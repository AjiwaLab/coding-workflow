# Instalasi plugin Noz Coding Agentic

Pilih plugin atau installer proyek. Memasang keduanya sekaligus bisa menampilkan nama skill dua kali. Plugin menyediakan lima skill. Profil pekerja opsional untuk Codex dan Claude Code tetap tersedia melalui installer proyek.

## Dari GitHub

Ganti OWNER/REPO dengan nama repo setelah kamu mengunggahnya. Gunakan direktori akar repo. Periksa izin dan sumber plugin sebelum memasang.

### Claude Code

Jalankan di sesi Claude Code.

```text
/plugin marketplace add OWNER/REPO
/plugin install noz-coding-agentic@noz
```

Buka sesi baru dan coba `/noz-coding-agentic:noz-ask Jelaskan titik masuk aplikasi`.

### Codex

Gunakan CLI yang mendukung `codex plugin`. Setelah pemasangan, buka ulang aplikasi dengan profil Codex yang sama.

```sh
codex plugin marketplace add https://github.com/OWNER/REPO.git
codex plugin add noz-coding-agentic@noz
```

Periksa daftar Plugins, lalu cari noz-ask di pemilih skill. Jika versi CLI tidak menerima URL, clone repo dan gunakan jalur lokal di bawah.

### Antigravity

```sh
agy plugin install https://github.com/OWNER/REPO
agy plugin list
```

Pastikan noz-coding-agentic aktif dan menampilkan lima skill. Jika validator memeriksa seluruh repo, AGENTS.md di akar berisi panduan kontributor. ZIP plugin mengecualikannya.

### Cursor

Unduh ZIP plugin atau clone repo. Ekstrak ZIP dahulu. Gunakan **Import from Disk** jika tersedia dan pilih folder yang langsung berisi plugin.json. Alternatif lokal untuk versi yang mendukungnya adalah menempatkan folder plugin di `~/.cursor/plugins/local/noz-coding-agentic/`. Periksa kebijakan organisasi bila impor lokal dinonaktifkan. Buka sesi baru dan periksa menu skill. Jika versi Cursor tidak mendukung plugin lokal, gunakan target cursor dari installer proyek.

## Uji paket lokal

Ekstrak ZIP ke folder tersendiri di luar proyek tujuan. Jalankan hanya perintah aplikasi yang kamu gunakan. Ganti /path/to/noz dengan path absolut folder yang berisi plugin.json, termasuk direktori tersembunyi.

```sh
claude plugin validate "/path/to/noz/.claude-plugin/plugin.json"
claude plugin marketplace add "/path/to/noz"
claude plugin install noz-coding-agentic@noz
```

```sh
codex plugin marketplace add "/path/to/noz"
codex plugin add noz-coding-agentic@noz
```

```sh
agy plugin validate "/path/to/noz" --strict
agy plugin install "/path/to/noz"
```

Uji dengan pertanyaan hanya-baca tentang satu fungsi. Periksa bahwa agen memuat noz-ask, menyebut lokasi kode yang benar, dan tidak mengubah file. Untuk menonaktifkan atau mencopot, gunakan pengelola plugin aplikasi. Installer proyek tidak mengelola plugin.

## Rilis

Unggah seluruh repo beserta direktori tersembunyi. GitHub Actions menjalankan tes dan menghasilkan artefak noz-plugin. Ekstrak artefak untuk mendapatkan noz-plugin.zip. Lampirkan ZIP tersebut ke GitHub Release bila siap. Workflow tidak menerbitkan rilis secara otomatis.

Referensi resmi untuk [Claude Code](https://code.claude.com/docs/en/plugins/install), [Codex](https://developers.openai.com/plugins/build/plugins), [Antigravity](https://antigravity.google/docs/plugins/) dan [Cursor](https://cursor.com/docs/plugins).
