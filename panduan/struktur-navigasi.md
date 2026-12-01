---
title: Struktur Navigasi
parent: Panduan
nav_order: 2
---

# Struktur Navigasi

Menu di sebelah kiri dibentuk otomatis dari *front matter* tiap halaman.

## Membuat kategori baru

1. Buat folder, misalnya `teknis/`.
2. Buat file `teknis/index.md`:

```yaml
---
title: Teknis
nav_order: 4
has_children: true
permalink: /teknis/
---
```

3. Untuk setiap halaman di dalamnya, tambahkan `parent: Teknis`.

## Tiga tingkat menu

Gunakan `grand_parent` pada halaman tingkat ketiga:

```yaml
---
title: Halaman Tingkat 3
parent: Sub Kategori
grand_parent: Kategori
---
```

## Menyembunyikan halaman dari menu

Tambahkan `nav_exclude: true` pada front matter.
