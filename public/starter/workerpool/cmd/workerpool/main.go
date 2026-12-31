package main

import (
	"context"
	"flag"
	"fmt"
	"log"
	"time"

	"ruanggo/workerpool/internal/workerpool"
)

func main() {
	workers := flag.Int("workers", 3, "jumlah worker")
	flag.Parse()

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()

	tugas := make([]workerpool.Tugas, 0, 8)
	for i := 1; i <= 8; i++ {
		tugas = append(tugas, workerpool.Tugas{ID: i, Nilai: i})
	}

	hasil, err := workerpool.Jalankan(ctx, *workers, tugas, func(_ context.Context, item workerpool.Tugas) (workerpool.Hasil, error) {
		time.Sleep(10 * time.Millisecond)
		return workerpool.Hasil{ID: item.ID, Nilai: item.Nilai * 2}, nil
	})
	if err != nil {
		log.Fatal(err)
	}

	fmt.Print("hasil:")
	for _, item := range hasil {
		fmt.Printf(" %d", item.Nilai)
	}
	fmt.Println()
}
