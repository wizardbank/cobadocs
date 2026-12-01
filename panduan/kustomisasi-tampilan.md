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
| Warna, font, ukuran, sudut membulat | `assets/css/style.css` (blok `:root` paling atas) |
| Kerangka seluruh halaman (`<head>`, footer) | `_layouts/default.html` |
| Tata letak halaman dokumentasi | `_layouts/doc.html` |
| Tata letak beranda | `_layouts/home.html` |
| Bilah atas (logo, pencarian, tombol) | `_includes/header.html` |
| Menu di sebelah kiri | `_includes/sidebar.html` |
| Perilaku pencarian, daftar isi, mode gelap | `assets/js/main.js` |
| Judul situs, URL, teks footer | `_config.yml` |

## Mengubah warna

Buka `assets/css/style.css`. Di bagian atas ada dua blok variabel: `:root` untuk mode terang dan `[data-theme="dark"]` untuk mode gelap.

```css
:root {
  --bg: #fbf9f4;        /* latar halaman */
  --text: #2b2a27;      /* warna teks */
  --accent: #c2410c;    /* warna aksen: tautan, tombol, menu aktif */
  --accent-soft: #fdeadb;
}
```

Mengganti `--accent` saja sudah cukup untuk mengubah kesan keseluruhan situs. Ingat untuk mengubahnya juga di blok mode gelap.

## Mengubah font

Font saat ini memakai font bawaan perangkat, jadi tidak ada yang diunduh dan situs tetap cepat. Untuk menggantinya, ubah `--font-sans`, `--font-serif`, atau `--font-mono` di `:root`. Jika ingin font dari Google Fonts, tambahkan tag `<link>` di `_layouts/default.html` sebelum baris `style.css`.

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
