---
layout: doc
title: Menulis Artikel Baru
description: Template front matter dan contoh elemen Markdown yang didukung.
section: Panduan
order: 2
---

## Langkah singkat

1. Buat file `.md` baru di folder bagian yang sesuai, misalnya `panduan/`.
2. Tambahkan *front matter* di bagian paling atas file.
3. Tulis isi dengan Markdown.
4. *Commit* dan *push*.

## Template front matter

Salin blok ini ke bagian paling atas file baru:

```yaml
---
layout: doc
title: Judul Artikel
description: Ringkasan satu kalimat (opsional).
section: Panduan
order: 3
---
```

| Kolom | Fungsi |
|---|---|
| `layout` | Selalu `doc` untuk halaman dokumentasi |
| `title` | Judul halaman dan teks di menu |
| `description` | Kalimat pembuka di bawah judul, juga tampil di beranda |
| `section` | Nama bagian di sidebar (harus ada di `_data/navigation.yml`) |
| `order` | Urutan di dalam bagian (angka kecil tampil lebih dulu) |

Judul `# H1` tidak perlu ditulis di isi, karena sudah dibuat otomatis dari `title`. Mulailah isi dengan `##`.

## Contoh elemen Markdown

### Teks dan daftar

Teks **tebal**, *miring*, `kode inline`, dan [tautan](https://github.com).

- Item pertama
- Item kedua
  - Sub-item

1. Langkah satu
2. Langkah dua

### Blok kode

```bash
git add .
git commit -m "Tambah artikel baru"
git push
```

Setiap blok kode punya tombol **Salin** di pojok kanan atas.

### Kotak catatan

Tulis `{: .note }`, `{: .important }`, atau `{: .warning }` tepat di atas paragraf, tanpa baris kosong di antaranya:

```markdown
{: .note }
Ini catatan biasa.
```

Hasilnya:

{: .note }
Ini catatan biasa untuk informasi tambahan.

{: .important }
Ini informasi penting yang jangan sampai terlewat.

{: .warning }
Ini peringatan tentang hal yang bisa menimbulkan masalah.

### Gambar

Simpan gambar di folder `assets/images/`, lalu panggil dengan:

{% raw %}
```markdown
![Deskripsi gambar]({{ "/assets/images/nama-file.png" | relative_url }})
```
{% endraw %}

### Kutipan

> Dokumentasi yang baik menghemat waktu semua orang.
