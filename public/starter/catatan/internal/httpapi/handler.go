package httpapi

import (
	"encoding/json"
	"errors"
	"net/http"

	"ruanggo/catatan/internal/domain"
	"ruanggo/catatan/internal/repository"
)

type Handler struct {
	repo *repository.Memory
}

func New(repo *repository.Memory) *Handler {
	return &Handler{repo: repo}
}

func (h *Handler) Routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /catatan", h.list)
	mux.HandleFunc("POST /catatan", h.create)
	mux.HandleFunc("GET /catatan/{id}", h.get)
	return mux
}

func (h *Handler) list(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, h.repo.List())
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

	c, err := h.repo.Create(domain.Catatan{Judul: input.Judul})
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
	c, err := h.repo.Get(r.PathValue("id"))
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
