# Knowledge Base

Knowledge base berbasis Markdown dengan Jekyll dan tema [Just the Docs](https://just-the-docs.com), dihosting di GitHub Pages.

## Cara memasang

1. Buat repositori baru di GitHub.
2. Upload semua file proyek ini ke repositori.
3. Edit `_config.yml`: ganti `wizardbank` dan `cobadocs`.
4. Buka **Settings → Pages**, pada *Build and deployment* pilih:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**
5. Tunggu 1 sampai 3 menit. Situs akan aktif di `https://wizardbank.github.io/cobadocs/`.

## Menambah konten

Lihat halaman *Panduan → Menulis Artikel Baru* di dalam situs.

## Menjalankan secara lokal

```bash
bundle install
bundle exec jekyll serve
```
