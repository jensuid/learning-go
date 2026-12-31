package workerpool

import (
	"context"
	"errors"
	"sort"
	"sync"
)

type Tugas struct {
	ID    int
	Nilai int
}

type Hasil struct {
	ID    int
	Nilai int
}

// Jalankan memproses tugas dengan sejumlah worker tetap.
// Fungsi kerja menerima context yang dibatalkan saat ada error atau pemanggil membatalkan.
func Jalankan(
	ctx context.Context,
	workers int,
	tugas []Tugas,
	kerja func(context.Context, Tugas) (Hasil, error),
) ([]Hasil, error) {
	if workers < 1 {
		return nil, errors.New("workerpool: workers harus minimal 1")
	}
	if kerja == nil {
		return nil, errors.New("workerpool: fungsi kerja tidak boleh nil")
	}

	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	jobCh := make(chan Tugas)
	resultCh := make(chan Hasil, len(tugas))
	errCh := make(chan error, 1)

	var wg sync.WaitGroup
	for i := 0; i < workers; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for job := range jobCh {
				select {
				case <-ctx.Done():
					return
				default:
				}

				hasil, err := kerja(ctx, job)
				if err != nil {
					select {
					case errCh <- err:
					default:
					}
					cancel()
					return
				}

				select {
				case resultCh <- hasil:
				case <-ctx.Done():
					return
				}
			}
		}()
	}

	go func() {
		defer close(jobCh)
		for _, job := range tugas {
			select {
			case jobCh <- job:
			case <-ctx.Done():
				return
			}
		}
	}()

	wg.Wait()
	close(resultCh)

	select {
	case err := <-errCh:
		return nil, err
	default:
	}
	if err := ctx.Err(); err != nil {
		return nil, err
	}

	hasil := make([]Hasil, 0, len(tugas))
	for item := range resultCh {
		hasil = append(hasil, item)
	}
	sort.Slice(hasil, func(i, j int) bool { return hasil[i].ID < hasil[j].ID })
	return hasil, nil
}
