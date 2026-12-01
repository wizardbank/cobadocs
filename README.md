# Knowledge Base

Knowledge base berbasis Markdown dengan Jekyll di GitHub Pages. Seluruh HTML, CSS, dan JavaScript ditulis sendiri, tanpa tema pihak ketiga.

## Cara memasang

1. Hapus semua file lama di repositori (jika ada), lalu upload seluruh isi proyek ini.
2. Pastikan `url`, `baseurl`, dan `repo` di `_config.yml` sudah benar.
3. Buka **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**
4. Tunggu 1 sampai 3 menit. Situs aktif di `https://wizardbank.github.io/cobadocs/`.

## Menambah halaman

Buat file `.md` di folder bagian yang sesuai dengan front matter:

```yaml
---
layout: doc
title: Judul Halaman
section: Panduan
order: 5
---
```

## Menjalankan secara lokal

```bash
bundle install
bundle exec jekyll serve
```

Dokumentasi lengkap ada di dalam situs, bagian *Panduan*.
