---
layout: doc
title: Pemecahan Masalah
description: Penyebab umum situs tampil rusak atau gagal dibangun.
section: FAQ
order: 2
---

## Situs tampil tanpa gaya (polos)

Hampir selalu karena `baseurl` salah. Di `_config.yml`, `baseurl` harus sama dengan nama repositori, diawali garis miring:

```yaml
baseurl: "/cobadocs"
```

Untuk repositori bernama `USERNAME.github.io`, kosongkan menjadi `baseurl: ""`.

## Halaman baru tidak muncul di menu

Periksa tiga hal di front matter halaman:

1. `layout: doc` ada.
2. `section:` sama persis dengan `title` di `_data/navigation.yml`.
3. `order:` berupa angka.

## Pencarian tidak menemukan halaman baru

Indeks pencarian dibuat saat build. Tunggu build selesai, lalu muat ulang paksa dengan Ctrl+Shift+R.

## Build gagal di tab Actions

Klik build yang gagal dan baca pesan error-nya. Penyebab paling umum:

- Front matter tidak ditutup dengan `---`.
- Indentasi YAML memakai tab, bukan spasi.
- Ada tanda kurung kurawal ganda atau kurung kurawal-persen di dalam teks yang tidak dimaksudkan sebagai kode Liquid.

{: .note }
Jika perlu menampilkan kode Liquid sebagai contoh di halaman, bungkus dengan tag raw dan endraw seperti yang dilakukan di halaman Menulis Artikel Baru.
