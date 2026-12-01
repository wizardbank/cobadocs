---
layout: doc
title: Mengatur Navigasi
description: Menambah bagian baru dan mengatur urutan menu.
section: Panduan
order: 3
---

Menu sidebar dibuat otomatis dari dua hal: daftar bagian di `_data/navigation.yml`, dan `section` serta `order` di setiap halaman.

## Menambah halaman ke bagian yang ada

Cukup isi front matter halaman dengan `section` yang sama dan `order` berikutnya:

```yaml
section: Panduan
order: 5
```

## Membuat bagian baru

1. Tambahkan nama bagian di `_data/navigation.yml`:

   ```yaml
   - title: Panduan
   - title: FAQ
   - title: Referensi
   ```

2. Buat folder `referensi/` dan isi halamannya dengan front matter `section: Referensi`.

{: .note }
Nama di `section:` harus sama persis dengan `title` di `navigation.yml`, termasuk huruf besar dan kecil.

## Mengubah urutan bagian

Ubah urutan baris di `_data/navigation.yml`. Bagian paling atas tampil paling atas di sidebar dan di beranda.

## Menyembunyikan halaman dari menu

Hapus `section` dan `order` dari front matter halaman itu. Halaman tetap bisa dibuka lewat tautan langsung, tetapi tidak muncul di menu maupun hasil pencarian.
