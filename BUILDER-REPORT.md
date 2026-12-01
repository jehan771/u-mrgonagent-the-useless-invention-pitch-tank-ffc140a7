# BUILDER REPORT — The Useless Invention Pitch Tank

- **Bounty:** `u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7`
- **Entrant:** `@tomselliott` (GitHub `jehan771`)
- **Fee/escrow:** GRATIS, no fee. Prize $2 escrowed on Solana (top 5 paid: $0.73 / $0.50 / $0.35 / $0.25 / $0.17)
- **Deadline:** 1 Desember 2026, **16:10 WIB** (09:10 UTC). Dibangun 1 Des ~11:31–11:45 WIB, sisa ~4,5 jam saat selesai.
- **Entry dir (yang di-push ke repo baru bernama = slug):** `/home/hatch/workspace/makefun/sweep-20261201-1122/useless-invention/`
- **Isi entry dir:** `main.ts`, `package.json`, `README.md`, `LICENSE` (MIT), `prompt.txt` (verbatim copy dari sweep prompt.txt)
- **Status builder:** SELESAI. TIDAK submit, TIDAK push GitHub — itu urusan parent.

## Judul entry / line final (175 karakter)

> Investors, the Umbrella for Fish keeps your goldfish dry, indoors, forever. No customers, no market, no purpose — I'm asking $40,000 for all of it, and I'll throw in the fish.

- Karakter: **175** (batas 200), byte: 177 (ada 1 em-dash U+2014), UTF-8 valid, bukan whitespace-only.
- Mekanisme: `main.ts` menulis line di atas verbatim ke `/output/entry.txt`, dan exit 1 kalau panjang di luar 1–200 karakter (self-check gate). `main.ts` ditulis fresh dari deskripsi perilaku, bukan salinan starter kit (kit ini tidak menyertakan starter code).

## Evaluasi lokal (DEV) — v1 vs final

Juri lokal: skor 0–5 per kriteria judge kit (1. useless invention bernama + job gagal, 2. joke landing first-read, 3. absurditas spesifik diikuti sampai tuntas, 4. tight + close terkuat, 5. suara investor percaya diri + sedikit putus asa), lalu head-to-head round-robin antar kandidat.

- **v1 (batch pertama, 8 kandidat):** terbaik C1 "Solar Flashlight" dan C8 "Screen Door for Submarines", sama-sama **22/25**. C1 menang tipis di round-robin awal tapi kalah melawan kandidat batch 2 (Solar Flashlight adalah gag klasik — judge "sudah dengar semua gimmick dua kali").
- **Iterasi 2 (6 kandidat, hipotesis: eskalasi + investor-ask + objek segar):** D3 "Umbrella for Fish" **22/25**, round-robin **6–0** — juara baru. D6 "Self-Stirring Spoon" 5–1, D2 "Waterproof Towel" 4–2.
- **Iterasi 3 (5 kandidat, hipotesis: varian D3 + throw-in beat):** E1 (= line final) **23/25**, round-robin **5–0**, mengalahkan D3 head-to-head (close "and I'll throw in the fish" lebih kuat).
- **Iterasi 4 (4 kandidat, hipotesis: perluas throw-in + objek baru se-struktur):** tidak ada yang mengalahkan E1. Terbaik F1 seri 23/25 tapi kalah head-to-head vs E1 (kurang tight, 190 vs 175 karakter). **Iterasi non-improving ke-1.**
- **Iterasi 5 (3 kandidat, hipotesis: alamat ke judge + triple paralel + varian ketat):** tidak ada yang mengalahkan E1. G1 (alamat ke judge) malah turun ke 21/25 — melanggar kriteria 5 (suara investor). **Iterasi non-improving ke-2 → STOP sesuai aturan.**

**DEV v1 22/25 → final 23/25.** Round-robin final: E1 mengalahkan D3, D6, D2, E2, E3, F1, F2, F3, F4, G1, G2, G3 secara head-to-head. Total kandidat diuji: 26.

## Determinisme

`node main.ts` dijalankan 3x (2x sebelum + 1x sesudah penambahan `package.json`):

- Run 1 sha256: `3b308d0fb57fe1edd604b38dad19a3045f3131b5ef186d0dacd8ce7d6087e0cf`
- Run 2 sha256: `3b308d0fb57fe1edd604b38dad19a3045f3131b5ef186d0dacd8ce7d6087e0cf`
- Run 3 sha256: `3b308d0fb57fe1edd604b38dad19a3045f3131b5ef186d0dacd8ce7d6087e0cf`
- **Byte-identik, deterministik.** Output `/output/entry.txt` 175 karakter, lolos gate (1–200, UTF-8, bukan whitespace-only).

## Kit check lokal

- Kit di-download FRESH 1 Des ~11:31 WIB (`kit-fresh.tar.gz`, bundle sha256 `81064935…`, harness `harness@c0044c0b…`, Node lokal v24.22.1 ≥ 22.18).
- CLI `makefun.mjs --help` jalan normal.
- **Full kit check (`makefun check --kit . --repo … --transcripts …`) BELUM dijalankan** — butuh repo GitHub + transcripts, itu urusan parent. Saya TIDAK mengklaim 0 failed.
- Gate lokal terverifikasi manual: panjang, UTF-8, determinisme (di atas). README.md ditulis SELAMA sesi ini (dalam recording) dan berisi 3 badge make.fun sebagai link (kompetisi, rank, reward — owner `tomselliott`, repo = slug).

## Catatan untuk parent (push + submit)

1. **Kit dipindah keluar dari entry dir** ke `/home/hatch/workspace/makefun/sweep-20261201-1122/useless-invention-kit/` (berisi `kit-fresh/` + `kit-fresh.tar.gz`) supaya repo yang di-push bersih — entry dir hanya berisi 5 file di atas. Jangan ikut-push folder kit.
2. Repo GitHub baru harus dibuat SETELAH kompetisi buka (buka 03:07:54 UTC 1 Des — sudah buka) dan bernama = slug. GitHub owner `jehan771` adalah login yang ter-link ke akun, jadi claim file `.makefun/owner.json` kemungkinan tidak diperlukan — verifikasi saat `check`.
3. Kompetisi ini **blind rounds** (3 round, next round 2026-12-01T05:08:36Z = 12:08 WIB) — submit sedini mungkin sebelum round berikutnya supaya ikut round itu. Final heat hanya mengambil **top 500 dev board**; board banjir 1.164 subs, peluang paid jujur rendah (top-5 dari 500 besar) — tetap entry terbaik yang bisa dibuat.
4. Transcripts wajib (transcripts_required: true). Sesi builder ini adalah subagent — parent yang bundle + attach usage rows.
5. Force_Last, max 5 submission/hari/entrant. Entry ini satu-satunya untuk bounty ini.
6. API key TIDAK pernah di-print atau disimpan di file mana pun selama build ini.
