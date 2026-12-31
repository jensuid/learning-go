package repository

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	"ruanggo/catatan-sqlite/internal/domain"
)

type SQLite struct {
	db *sql.DB
}

func NewSQLite(db *sql.DB) *SQLite {
	return &SQLite{db: db}
}

func (s *SQLite) Migrate(ctx context.Context) error {
	_, err := s.db.ExecContext(ctx, `
		CREATE TABLE IF NOT EXISTS catatan (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			judul TEXT NOT NULL
		)`)
	return err
}

func (s *SQLite) Create(ctx context.Context, c domain.Catatan) (domain.Catatan, error) {
	if err := c.Valid(); err != nil {
		return domain.Catatan{}, err
	}

	result, err := s.db.ExecContext(ctx, `INSERT INTO catatan (judul) VALUES (?)`, c.Judul)
	if err != nil {
		return domain.Catatan{}, err
	}
	id, err := result.LastInsertId()
	if err != nil {
		return domain.Catatan{}, err
	}
	c.ID = fmt.Sprintf("%d", id)
	return c, nil
}

func (s *SQLite) Get(ctx context.Context, id string) (domain.Catatan, error) {
	var c domain.Catatan
	err := s.db.QueryRowContext(ctx, `SELECT id, judul FROM catatan WHERE id = ?`, id).Scan(&c.ID, &c.Judul)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.Catatan{}, domain.ErrTidakDitemukan
	}
	if err != nil {
		return domain.Catatan{}, err
	}
	return c, nil
}

func (s *SQLite) List(ctx context.Context) ([]domain.Catatan, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT id, judul FROM catatan ORDER BY id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	result := make([]domain.Catatan, 0)
	for rows.Next() {
		var c domain.Catatan
		if err := rows.Scan(&c.ID, &c.Judul); err != nil {
			return nil, err
		}
		result = append(result, c)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return result, nil
}
