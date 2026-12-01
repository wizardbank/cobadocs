---
title: Menulis Artikel Baru
parent: Panduan
nav_order: 1
---

# Menulis Artikel Baru
{: .no_toc }

## Daftar isi
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Langkah singkat

1. Buat file `.md` baru di folder yang sesuai (misalnya `panduan/`).
2. Tambahkan *front matter* di bagian paling atas file.
3. Tulis isi artikel dengan Markdown.
4. *Commit* dan *push* ke GitHub.

## Template front matter

Salin blok ini ke bagian paling atas file baru:

```yaml
---
title: Judul Artikel
parent: Panduan        # nama halaman induk (opsional)
nav_order: 3           # urutan di menu (opsional)
---
```

## Contoh elemen Markdown

### Teks dan daftar

Teks **tebal**, *miring*, dan `kode inline`.

- Item pertama
- Item kedua

### Blok kode

```bash
git add .
git commit -m "Tambah artikel baru"
git push
```

### Callout (kotak catatan)

{: .note }
Ini adalah catatan biasa.

{: .important }
Ini informasi penting.

{: .warning }
Ini peringatan.

### Tabel

| Kolom A | Kolom B |
|---------|---------|
| Isi 1   | Isi 2   |

### Gambar

Simpan gambar di folder `assets/images/`, lalu panggil dengan:

```markdown
![Deskripsi gambar]({{ "/assets/images/nama-file.png" | relative_url }})
```
