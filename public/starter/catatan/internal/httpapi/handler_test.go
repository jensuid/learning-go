package httpapi

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"ruanggo/catatan/internal/repository"
)

func newServer() http.Handler {
	return New(repository.NewMemory()).Routes()
}

func TestCreateAndGet(t *testing.T) {
	server := newServer()

	req := httptest.NewRequest(http.MethodPost, "/catatan", strings.NewReader(`{"judul":"Belajar Go"}`))
	rec := httptest.NewRecorder()
	server.ServeHTTP(rec, req)

	if rec.Code != http.StatusCreated {
		t.Fatalf("status create = %d; ingin %d", rec.Code, http.StatusCreated)
	}

	var created struct {
		ID    string `json:"id"`
		Judul string `json:"judul"`
	}
	if err := json.NewDecoder(rec.Body).Decode(&created); err != nil {
		t.Fatal(err)
	}
	if created.ID != "1" || created.Judul != "Belajar Go" {
		t.Fatalf("respons create = %+v", created)
	}

	req = httptest.NewRequest(http.MethodGet, "/catatan/"+created.ID, nil)
	rec = httptest.NewRecorder()
	server.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status get = %d; ingin %d", rec.Code, http.StatusOK)
	}
}

func TestCreateInvalid(t *testing.T) {
	server := newServer()
	req := httptest.NewRequest(http.MethodPost, "/catatan", strings.NewReader(`{}`))
	rec := httptest.NewRecorder()
	server.ServeHTTP(rec, req)

	if rec.Code != http.StatusBadRequest {
		t.Fatalf("status = %d; ingin %d", rec.Code, http.StatusBadRequest)
	}
}

func TestGetMissing(t *testing.T) {
	server := newServer()
	req := httptest.NewRequest(http.MethodGet, "/catatan/99", nil)
	rec := httptest.NewRecorder()
	server.ServeHTTP(rec, req)

	if rec.Code != http.StatusNotFound {
		t.Fatalf("status = %d; ingin %d", rec.Code, http.StatusNotFound)
	}
}
