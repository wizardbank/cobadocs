---
layout: doc
title: Pertanyaan Umum
description: Jawaban untuk pertanyaan yang paling sering muncul.
section: FAQ
order: 1
---

## Berapa lama perubahan muncul di situs?

Biasanya 1 sampai 3 menit setelah *push*. Buka tab **Actions** di repositori GitHub untuk melihat status build.

## Bagaimana cara melihat hasilnya di komputer sendiri?

Install Ruby, lalu jalankan di folder proyek:

```bash
bundle install
bundle exec jekyll serve
```

Buka `http://localhost:4000/cobadocs/` di browser.

## Apakah pencarian perlu diatur?

Tidak. File `search.json` dibuat otomatis dari semua halaman yang punya `section`. Cukup tulis halaman baru dan ia akan ikut tercari.

## Bagaimana mengganti ke mode gelap?

Klik ikon matahari/bulan di pojok kanan atas. Pilihan Anda tersimpan di browser, dan secara bawaan mengikuti pengaturan perangkat.
