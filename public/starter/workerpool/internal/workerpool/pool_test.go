package workerpool

import (
	"context"
	"errors"
	"testing"
)

func TestJalankan(t *testing.T) {
	tugas := []Tugas{{1, 1}, {2, 2}, {3, 3}, {4, 4}, {5, 5}}
	hasil, err := Jalankan(context.Background(), 3, tugas, func(_ context.Context, item Tugas) (Hasil, error) {
		return Hasil{ID: item.ID, Nilai: item.Nilai * 2}, nil
	})
	if err != nil {
		t.Fatal(err)
	}
	if len(hasil) != len(tugas) {
		t.Fatalf("jumlah hasil = %d; ingin %d", len(hasil), len(tugas))
	}
	for i, item := range hasil {
		if item.ID != i+1 || item.Nilai != (i+1)*2 {
			t.Fatalf("hasil[%d] = %+v", i, item)
		}
	}
}

func TestErrorMenghentikanPool(t *testing.T) {
	_, err := Jalankan(context.Background(), 2, []Tugas{{1, 1}, {2, 2}}, func(_ context.Context, item Tugas) (Hasil, error) {
		if item.ID == 2 {
			return Hasil{}, errors.New("gagal memproses")
		}
		return Hasil{ID: item.ID, Nilai: item.Nilai}, nil
	})
	if err == nil || err.Error() != "gagal memproses" {
		t.Fatalf("error = %v", err)
	}
}

func TestContextDibatalkan(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	_, err := Jalankan(ctx, 2, []Tugas{{1, 1}}, func(_ context.Context, item Tugas) (Hasil, error) {
		return Hasil{ID: item.ID, Nilai: item.Nilai}, nil
	})
	if !errors.Is(err, context.Canceled) {
		t.Fatalf("error = %v; ingin context.Canceled", err)
	}
}

func TestWorkersInvalid(t *testing.T) {
	_, err := Jalankan(context.Background(), 0, nil, func(_ context.Context, item Tugas) (Hasil, error) {
		return Hasil{ID: item.ID}, nil
	})
	if err == nil {
		t.Fatal("ingin error untuk workers 0")
	}
}
