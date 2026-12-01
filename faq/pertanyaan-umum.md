---
title: Pertanyaan Umum
parent: FAQ
nav_order: 1
---

# Pertanyaan Umum

## Berapa lama perubahan muncul di situs?

Biasanya 1 sampai 3 menit setelah *push*. Cek tab **Actions** di repositori untuk melihat status build.

## Bagaimana cara melihat hasilnya di komputer sendiri?

Install Ruby, lalu jalankan:

```bash
bundle install
bundle exec jekyll serve
```

Buka `http://localhost:4000/NAMA-REPO/` di browser.

## Pencarian tidak menemukan halaman baru

Pencarian dibangun saat build. Tunggu build selesai lalu muat ulang halaman dengan menekan Ctrl+Shift+R.
