package main

import (
	"bytes"
	"encoding/json"
	"flag"
	"io"
	"log"
	"mime"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"time"
)

type executeRequest struct {
	Code string `json:"code"`
}

func main() {
	addr := flag.String("addr", ":8080", "HTTP listen address")
	dist := flag.String("dist", "dist", "built web assets directory")
	flag.Parse()

	client := &http.Client{Timeout: 25 * time.Second}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /api/execute", func(w http.ResponseWriter, r *http.Request) {
		var input executeRequest
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 64_000)).Decode(&input); err != nil || len(input.Code) > 50_000 {
			http.Error(w, `{"error":"Kode tidak valid atau terlalu besar."}`, http.StatusBadRequest)
			return
		}
		form := url.Values{"version": {"2"}, "body": {input.Code}, "withVCS": {"true"}}
		req, err := http.NewRequestWithContext(r.Context(), http.MethodPost, "https://go.dev/_/compile", strings.NewReader(form.Encode()))
		if err != nil {
			http.Error(w, `{"error":"Gagal menyiapkan playground."}`, http.StatusInternalServerError)
			return
		}
		req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		resp, err := client.Do(req)
		if err != nil {
			http.Error(w, `{"error":"Go Playground tidak dapat dihubungi."}`, http.StatusBadGateway)
			return
		}
		defer resp.Body.Close()
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(resp.StatusCode)
		_, _ = io.Copy(w, io.LimitReader(resp.Body, 2_000_000))
	})
	mux.HandleFunc("GET /api/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write(bytes.NewBufferString(`{"status":"ok"}`).Bytes())
	})
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		clean := filepath.Clean(r.URL.Path)
		path := filepath.Join(*dist, clean)
		if clean == "/" || clean == "." {
			path = filepath.Join(*dist, "index.html")
		}
		info, err := os.Stat(path)
		if err == nil && !info.IsDir() {
			if ext := filepath.Ext(path); ext != "" {
				w.Header().Set("Content-Type", mime.TypeByExtension(ext))
			}
			http.ServeFile(w, r, path)
			return
		}
		http.ServeFile(w, r, filepath.Join(*dist, "index.html"))
	})

	server := &http.Server{Addr: *addr, Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Printf("RuangGo tersedia di http://localhost%s", *addr)
	log.Fatal(server.ListenAndServe())
}
