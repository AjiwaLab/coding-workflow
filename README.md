# Noz Coding Agentic

Lima skill untuk merancang, menjelaskan, memperbaiki, dan menguji kode. Orchestrator mengatur urutan kerja. Semua instruksi berjalan di agen yang kamu gunakan. Tidak perlu VS Code, Zoo Code, atau server tambahan.

## Pasang di satu proyek

Gunakan Node.js 20 atau lebih baru. Buka terminal di direktori repo ini. Ganti path contoh dengan direktori proyek yang sudah ada. Pilih satu perintah sesuai aplikasi.

```powershell
node scripts/manage.mjs install codex "C:\proyek\toko" --workers
node scripts/manage.mjs install claude "C:\proyek\toko" --workers
node scripts/manage.mjs install antigravity "C:\proyek\toko"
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

Gunakan versi repo dan opsi yang sama seperti saat memasang.

```powershell
node scripts/manage.mjs uninstall codex "C:\proyek\toko" --workers
```

Pencopotan memeriksa isi seluruh berkas terpasang terlebih dahulu. Jika ada perubahan atau berkas hilang, simpan salinan pekerjaanmu lalu bandingkan dengan versi asli. Berkas tambahan tetap ada. Untuk memperbarui, copot versi lama sebelum mengganti versi repo. Mencopot target Codex juga menghapus skill yang dipakai bersama Antigravity.

## Pengujian

Jalankan `node scripts/validate.mjs`. Tes memakai direktori sementara dalam repo. Tes memeriksa struktur paket, referensi lokal, pemasangan, penolakan konflik, perubahan lokal dan pencopotan. Lihat [10 kasus evaluasi](evals/README.md) untuk menilai mutu jawaban model secara terpisah.

Folder skills berisi sumber peran. Installer menyertakan shared dan templates di setiap paket tujuan. Tautan relatif dalam SKILL.md berlaku setelah instalasi.

## Lisensi

[Apache 2.0](LICENSE). Lihat [asal materi dan perubahan](ATTRIBUTION.md).
