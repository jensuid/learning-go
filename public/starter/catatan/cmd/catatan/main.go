package main

import (
	"errors"
	"log"
	"net/http"
	"time"

	"ruanggo/catatan/internal/httpapi"
	"ruanggo/catatan/internal/repository"
)

func main() {
	repo := repository.NewMemory()
	api := httpapi.New(repo)

	server := &http.Server{
		Addr:              ":8080",
		Handler:           api.Routes(),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	log.Println("layanan catatan berjalan di http://localhost:8080")
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}
