---
layout: doc
title: Kustomisasi Tampilan
description: File mana yang diedit untuk mengubah warna, font, dan tata letak.
section: Panduan
order: 4
---

Seluruh tampilan ditulis sendiri, jadi semua file ada di repositori ini dan bisa diubah bebas.

## Peta file

| Ingin mengubah | Buka file |
|---|---|
| Warna, font, ukuran, sudut membulat | `assets/css/style.css` (blok `:root` dan `[data-theme="dark"]` paling atas) |
| Kerangka seluruh halaman (`<head>`, footer) | `_layouts/default.html` |
| Tata letak halaman dokumentasi | `_layouts/doc.html` |
| Tata letak beranda | `_layouts/home.html` |
| Bilah atas (logo, pencarian, tombol) | `_includes/header.html` |
| Menu di sebelah kiri | `_includes/sidebar.html` |
| Perilaku pencarian, daftar isi, mode gelap | `assets/js/main.js` |
| Judul situs, URL, teks footer | `_config.yml` |

## Mengubah warna

Buka `assets/css/style.css`. Di bagian atas ada dua blok token: `:root` untuk mode terang dan `[data-theme="dark"]` untuk mode gelap. Namanya mengikuti konvensi shadcn/ui, dan nilainya memakai format `oklch`.

```css
:root {
  --background: oklch(1 0 0);                  /* latar halaman */
  --foreground: oklch(0.3211 0 0);             /* warna teks */
  --primary: oklch(0.6231 0.188 259.8145);     /* tombol dan aksen utama */
  --accent: oklch(0.9514 0.025 236.8242);      /* latar lembut: menu aktif, hover */
  --muted-foreground: oklch(0.551 0.0234 264.3637); /* teks redup */
}
```

Untuk mengganti tema, tempel token baru dari generator seperti shadcnblocks.com ke dua blok tersebut. Warna tautan memakai `--link`, yang sengaja dibuat sedikit lebih gelap dari `--primary` agar mudah dibaca.

## Mengubah font

Font dimuat dari Google Fonts lewat tag `<link>` di `_layouts/default.html`: Inter untuk teks, JetBrains Mono untuk kode, dan Source Serif 4 untuk kutipan. Untuk mengganti font:

1. Ubah alamat Google Fonts di `_layouts/default.html`.
2. Ubah `--font-sans`, `--font-serif`, atau `--font-mono` di `:root`.

Jika font gagal dimuat, browser otomatis memakai font bawaan perangkat.

## Mengubah tata letak

Lebar sidebar dan lebar daftar isi diatur di `.doc-shell`:

```css
.doc-shell {
  grid-template-columns: 260px minmax(0, 1fr) 230px;
}
```

Angka pertama adalah lebar sidebar, angka ketiga lebar daftar isi di kanan. Lebar teks artikel diatur oleh `.prose { max-width: 740px; }`.

{: .important }
Jika Anda mengubah file di `_layouts` atau `_includes`, perhatikan tanda {% raw %}`{{ ... }}`{% endraw %} dan {% raw %}`{% ... %}`{% endraw %}. Itu kode Liquid dari Jekyll, jadi jangan dihapus sebagian.
