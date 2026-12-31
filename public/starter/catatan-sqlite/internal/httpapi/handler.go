package httpapi

import (
	"encoding/json"
	"errors"
	"net/http"

	"ruanggo/catatan-sqlite/internal/domain"
	"ruanggo/catatan-sqlite/internal/repository"
)

type Handler struct {
	repo *repository.SQLite
}

func New(repo *repository.SQLite) *Handler {
	return &Handler{repo: repo}
}

func (h *Handler) Routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /catatan", h.list)
	mux.HandleFunc("POST /catatan", h.create)
	mux.HandleFunc("GET /catatan/{id}", h.get)
	return mux
}

func (h *Handler) list(w http.ResponseWriter, r *http.Request) {
	items, err := h.repo.List(r.Context())
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca catatan")
		return
	}
	writeJSON(w, http.StatusOK, items)
}

func (h *Handler) create(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	var input struct {
		Judul string `json:"judul"`
	}
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeError(w, http.StatusBadRequest, "body JSON tidak valid")
		return
	}

	c, err := h.repo.Create(r.Context(), domain.Catatan{Judul: input.Judul})
	if errors.Is(err, domain.ErrJudulKosong) {
		writeError(w, http.StatusBadRequest, "judul wajib diisi")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal menyimpan catatan")
		return
	}
	writeJSON(w, http.StatusCreated, c)
}

func (h *Handler) get(w http.ResponseWriter, r *http.Request) {
	c, err := h.repo.Get(r.Context(), r.PathValue("id"))
	if errors.Is(err, domain.ErrTidakDitemukan) {
		writeError(w, http.StatusNotFound, "catatan tidak ditemukan")
		return
	}
	if err != nil {
		writeError(w, http.StatusInternalServerError, "gagal membaca catatan")
		return
	}
	writeJSON(w, http.StatusOK, c)
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}
