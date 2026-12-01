---
layout: doc
title: Pengenalan
description: Cara kerja situs ini dan struktur foldernya.
section: Panduan
order: 1
---

Situs ini adalah kumpulan file Markdown yang diubah menjadi halaman web oleh Jekyll di GitHub Pages. Tidak ada tema pihak ketiga: semua tampilan ditulis khusus dan ada di dalam repositori.

## Struktur folder

```text
.
├── _config.yml          # pengaturan situs
├── _data/
│   └── navigation.yml   # urutan bagian di sidebar
├── _layouts/            # kerangka halaman (default, doc, home)
├── _includes/           # potongan HTML (header, sidebar)
├── assets/
│   ├── css/style.css    # seluruh tampilan
│   ├── js/main.js       # pencarian, daftar isi, mode gelap
│   └── images/          # gambar
├── panduan/             # halaman bagian "Panduan"
├── faq/                 # halaman bagian "FAQ"
├── index.md             # beranda
└── search.json          # indeks pencarian (dibuat otomatis)
```

## Alur kerja

1. Tulis atau ubah file `.md`.
2. *Commit* dan *push* ke GitHub.
3. GitHub Pages membangun ulang situs (biasanya 1 sampai 3 menit).

Menu di sidebar, kartu di beranda, tombol sebelumnya/berikutnya, dan indeks pencarian dibuat otomatis dari halaman yang Anda tulis.
