package repository

import (
	"fmt"
	"sync"

	"ruanggo/catatan/internal/domain"
)

type Memory struct {
	mu    sync.Mutex
	data  map[string]domain.Catatan
	order []string
}

func NewMemory() *Memory {
	return &Memory{data: make(map[string]domain.Catatan)}
}

func (m *Memory) Create(c domain.Catatan) (domain.Catatan, error) {
	if err := c.Valid(); err != nil {
		return domain.Catatan{}, err
	}

	m.mu.Lock()
	defer m.mu.Unlock()

	c.ID = fmt.Sprintf("%d", len(m.data)+1)
	m.data[c.ID] = c
	m.order = append(m.order, c.ID)
	return c, nil
}

func (m *Memory) Get(id string) (domain.Catatan, error) {
	m.mu.Lock()
	defer m.mu.Unlock()

	c, ok := m.data[id]
	if !ok {
		return domain.Catatan{}, domain.ErrTidakDitemukan
	}
	return c, nil
}

func (m *Memory) List() []domain.Catatan {
	m.mu.Lock()
	defer m.mu.Unlock()

	result := make([]domain.Catatan, 0, len(m.order))
	for _, id := range m.order {
		result = append(result, m.data[id])
	}
	return result
}
