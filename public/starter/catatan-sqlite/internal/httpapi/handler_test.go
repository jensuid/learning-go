package httpapi

import (
	"context"
	"database/sql"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	_ "modernc.org/sqlite"

	"ruanggo/catatan-sqlite/internal/repository"
)

func newServer(t *testing.T) http.Handler {
	t.Helper()
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatal(err)
	}
	db.SetMaxOpenConns(1)
	t.Cleanup(func() { _ = db.Close() })

	repo := repository.NewSQLite(db)
	if err := repo.Migrate(context.Background()); err != nil {
		t.Fatal(err)
	}
	return New(repo).Routes()
}

func TestCreateAndGet(t *testing.T) {
	server := newServer(t)

	req := httptest.NewRequest(http.MethodPost, "/catatan", strings.NewReader(`{"judul":"Belajar SQLite"}`))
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
	if created.ID != "1" || created.Judul != "Belajar SQLite" {
		t.Fatalf("respons create = %+v", created)
	}

	req = httptest.NewRequest(http.MethodGet, "/catatan/"+created.ID, nil)
	rec = httptest.NewRecorder()
	server.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("status get = %d; ingin %d", rec.Code, http.StatusOK)
	}
}

func TestList(t *testing.T) {
	server := newServer(t)
	for _, judul := range []string{"Satu", "Dua"} {
		req := httptest.NewRequest(http.MethodPost, "/catatan", strings.NewReader(`{"judul":"`+judul+`"}`))
		rec := httptest.NewRecorder()
		server.ServeHTTP(rec, req)
		if rec.Code != http.StatusCreated {
			t.Fatalf("status create = %d", rec.Code)
		}
	}

	req := httptest.NewRequest(http.MethodGet, "/catatan", nil)
	rec := httptest.NewRecorder()
	server.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("status list = %d", rec.Code)
	}
	var items []map[string]string
	if err := json.NewDecoder(rec.Body).Decode(&items); err != nil {
		t.Fatal(err)
	}
	if len(items) != 2 {
		t.Fatalf("jumlah item = %d; ingin 2", len(items))
	}
}

func TestCreateInvalid(t *testing.T) {
	server := newServer(t)
	req := httptest.NewRequest(http.MethodPost, "/catatan", strings.NewReader(`{}`))
	rec := httptest.NewRecorder()
	server.ServeHTTP(rec, req)
	if rec.Code != http.StatusBadRequest {
		t.Fatalf("status = %d; ingin %d", rec.Code, http.StatusBadRequest)
	}
}

func TestGetMissing(t *testing.T) {
	server := newServer(t)
	req := httptest.NewRequest(http.MethodGet, "/catatan/99", nil)
	rec := httptest.NewRecorder()
	server.ServeHTTP(rec, req)
	if rec.Code != http.StatusNotFound {
		t.Fatalf("status = %d; ingin %d", rec.Code, http.StatusNotFound)
	}
}
