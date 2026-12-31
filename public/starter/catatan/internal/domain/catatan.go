package domain

import (
	"errors"
	"strings"
)

var (
	ErrJudulKosong    = errors.New("judul catatan wajib diisi")
	ErrTidakDitemukan = errors.New("catatan tidak ditemukan")
)

type Catatan struct {
	ID    string `json:"id"`
	Judul string `json:"judul"`
}

func (c Catatan) Valid() error {
	if strings.TrimSpace(c.Judul) == "" {
		return ErrJudulKosong
	}
	return nil
}
