# Noz Coding Agentic v0.3.0

Noz Coding Agentic menyediakan lima skill untuk Claude Code, Codex, Antigravity, dan Cursor. Kamu bisa menelusuri kode, merancang perubahan, menyelidiki bug, menerapkan perbaikan, atau membagi pekerjaan antaragen.

Semua skill berjalan di aplikasi yang kamu gunakan. Kamu tidak perlu memasang ekstensi Zoo Code, menjalankan server tambahan, atau mengunduh dependensi npm.

## Plugin atau installer proyek?

**[Pasang plugin dari GitHub atau ZIP](integrations/PLUGINS.md)** untuk menggunakan lima skill melalui pengelola plugin aplikasi. Ekstrak ZIP sebelum memasang. Pilih folder yang langsung berisi `plugin.json`.

**Installer proyek** cocok jika kamu perlu profil pekerja Codex dan Claude Code atau aplikasi belum mendukung plugin lokal. Gunakan repo lengkap untuk perintah Node.js di bawah. Jangan memasang kedua metode di proyek yang sama.

[Instalasi](#pasang-di-satu-proyek) · [Contoh pemakaian](#pilih-peran) · [Delegasi](#delegasi) · [Pencopotan](#copot-atau-perbarui) · [Pemecahan masalah](#pemecahan-masalah)

## Pasang untuk empat aplikasi sekaligus

Ekstrak ZIP dan buka terminal di folder yang berisi `scripts/manage.mjs`. Siapkan Node.js 20 atau lebih baru. Ganti `C:\proyek\toko` dengan folder proyek yang ingin kamu kerjakan.

```powershell
node --version
node scripts/manage.mjs install all "C:\proyek\toko" --workers
```

Di macOS atau Linux, ganti path Windows dengan path proyek, misalnya `"$HOME/proyek/toko"`. Hapus `--workers` jika hanya perlu skill. Installer memeriksa konflik di semua target sebelum menulis berkas.

| Aplikasi | Lokasi skill dalam proyek | Profil tambahan dengan `--workers` |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | 4 di `.claude/agents/` |
| Codex | `.agents/skills/` | 4 di `.codex/agents/` |
| Antigravity | `.agents/skills/` bersama Codex | Tidak ada |
| [Cursor](integrations/cursor/README.md) | `.cursor/skills/` | Tidak ada |

Buka sesi baru di **proyek tujuan**. Misalnya, di Codex coba permintaan ini.

```text
$noz-ask Di mana aplikasi mulai berjalan? Tunjukkan file dan fungsi
yang pertama kali dipanggil. Jangan ubah file.
```

Jika pemasangan `all` berhasil, langsung lanjut ke [contoh pemakaian](#pilih-peran). Jika sebagian target sudah terpasang, gunakan perintah terpisah untuk target yang belum ada.

## Pasang di satu proyek

Jalankan satu perintah sesuai aplikasi dari folder Noz Coding Agentic. Folder proyek tujuan harus sudah ada.

```powershell
node scripts/manage.mjs install codex "C:\proyek\toko" --workers
node scripts/manage.mjs install claude "C:\proyek\toko" --workers
node scripts/manage.mjs install antigravity "C:\proyek\toko"
node scripts/manage.mjs install cursor "C:\proyek\toko"
```

Codex dan Antigravity berbagi `.agents/skills`. Jika memakai keduanya di satu proyek, cukup pasang target Codex sekali. Claude Code memakai `.claude/skills`. Buka ulang sesi dari proyek tujuan.

Opsi `--workers` menambahkan empat profil pekerja ke `.codex/agents` atau `.claude/agents`. Hapus opsi itu jika hanya perlu skill. Antigravity memakai skill saja. Instalasi berhenti jika salah satu direktori skill atau file profil tujuan sudah ada.

PowerShell dan shell POSIX juga tersedia.

```powershell
.\scripts\install.ps1 codex "C:\proyek\toko" --workers
.\scripts\uninstall.ps1 codex "C:\proyek\toko" --workers
```

```sh
sh scripts/install.sh claude /path/to/project --workers
sh scripts/uninstall.sh claude /path/to/project --workers
```

## Pilih peran

| Skill | Contoh permintaan |
| --- | --- |
| noz-ask | Telusuri alur login. Tunjukkan file dan fungsi yang menangani sesi. |
| noz-architect | Rancang migrasi yang tetap melayani klien lama. Tulis rencana saja. |
| noz-debug | investigate mengapa keranjang kosong setelah aplikasi dibuka ulang. |
| noz-code | Terapkan batas jumlah 1 sampai 99. Uji kedua batas dan input di luarnya. |
| noz-orchestrator | Bagi perubahan API dan UI, tentukan pemilik file, lalu uji integrasi. |

Di [Codex](integrations/codex/README.md) coba `$noz-ask Jelaskan alur login`. Di [Claude Code](integrations/claude/README.md) coba `/noz-ask Jelaskan alur login`. Di [Antigravity](integrations/antigravity/README.md) sebut nama skill dalam permintaan dan periksa apakah aplikasi memuatnya.

Di Cursor, buka chat Agent dan cari `/noz-ask` di menu skill. Pilih jika tersedia, lalu minta penjelasan alur login.

Untuk diagnosis, gunakan `noz-debug investigate`. Minta `noz-debug fix` untuk mengizinkan perbaikan. Profil debug memiliki akses tulis. Jika perlu melarang penulisan secara teknis, gunakan sandbox hanya-baca dan batasi alat eksternal.

## Delegasi

Koordinator memeriksa dependensi dan memberi setiap pekerja ruang lingkup, bukti awal, batas file, dan syarat selesai. Gunakan delegasi paralel hanya jika pengguna dan aplikasi mengizinkan serta pekerjaan independen. Jika delegasi tidak tersedia, satu agen menjalankan tahapan berurutan. Periksa hasil dan diff sebelum menerima laporan.

Contoh permintaan di Codex ketika profil pekerja tersedia.

```text
$noz-orchestrator Gunakan subagen noz-ask untuk menelusuri alur pembayaran
dan noz-architect untuk menilai risiko migrasi. Jalankan secara paralel.
Kembalikan bukti dan rencana. Jangan ubah file.
```

Skill tidak mengaktifkan hak akses baru. Profil pekerja membutuhkan dukungan aplikasi dan kepercayaan proyek. Periksa izin sebelum memakai data sensitif.

## Copot atau perbarui

Gunakan versi repo, target dan opsi yang sama seperti saat memasang. Untuk instalasi satu aplikasi, ganti `all` dengan nama target. Jika instalasi awal tanpa `--workers`, hapus opsi tersebut saat mencopot.

```powershell
node scripts/manage.mjs uninstall all "C:\proyek\toko" --workers
```

Pencopotan memeriksa isi seluruh berkas terpasang terlebih dahulu. Jika ada perubahan atau berkas hilang, simpan salinan pekerjaanmu lalu bandingkan dengan versi asli. Berkas tambahan tetap ada. Untuk memperbarui, copot versi lama sebelum mengganti versi repo. Mencopot target Codex juga menghapus skill yang dipakai bersama Antigravity.

## Pemecahan masalah

| Gejala | Langkah pemeriksaan |
| --- | --- |
| `Already exists` | Periksa folder yang disebutkan. Jika Codex sudah terpasang, Antigravity dapat memakai folder yang sama. |
| `Unsafe directory` | Periksa apakah jalur tujuan berisi file, symlink, atau junction. Pilih direktori proyek biasa. |
| Skill tidak muncul | Pastikan sesi dibuka di proyek tujuan. Periksa keberadaan `noz-ask/SKILL.md` di folder skill aplikasi. Mulai sesi baru. |
| Subagen tidak tersedia | Periksa apakah instalasi memakai `--workers` dan aplikasi mendukung profil proyek. Koordinator tetap bisa bekerja berurutan. |
| Pencopotan ditolak | Cocokkan versi installer dan opsi pemasangan. Cadangkan perubahan lokal sebelum memulihkan berkas yang berbeda. |

## Pengujian

Pada versi 0.3.0, tes lokal pemasangan dan pencopotan lulus untuk empat target dan `all`. Codex CLI 0.179.0 mendeteksi kelima skill pada uji versi 0.1.0. Pemanggilan skill dari aplikasi Claude Code, Cursor dan Antigravity serta delegasi antaragen belum diuji langsung.

Jalankan `node scripts/validate.mjs`. Tes memakai direktori sementara dalam repo. Tes memeriksa struktur paket, referensi lokal, pemasangan, penolakan konflik, perubahan lokal dan pencopotan. Lihat [10 kasus evaluasi](evals/README.md) untuk menilai mutu jawaban model secara terpisah.

Folder skills berisi sumber peran. Installer menyertakan shared dan templates di setiap paket tujuan. Installer menyesuaikan tautan agar setiap salinan tetap mandiri.

Jalankan `node scripts/check-plugin.mjs` dari repo untuk memeriksa manifest, katalog dan tautan. Tambahkan path folder plugin hasil ekstraksi sebagai argumen untuk memeriksa paket terpisah.

Pemasangan plugin lokal diuji dengan Codex, Claude Code dan Antigravity dalam konfigurasi sementara. Struktur paket Cursor diperiksa tanpa menjalankan aplikasinya. Pemasangan melalui GitHub memerlukan repo yang sudah dipublikasikan.

## Lisensi

[Apache 2.0](LICENSE). Lihat [asal materi dan perubahan](ATTRIBUTION.md).
