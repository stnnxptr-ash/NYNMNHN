// =========================================================
// KONFIGURASI & DATA JADWAL JANUARI 2027
// =========================================================
const HARI_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const EXAM_DAYS = [6, 7, 8, 11, 12];
const STREAK_THRESHOLD = 70; // Minimal 70% checklist selesai = 1 hari streak

const TEMPLATE_FASE1_BELAJAR = [
  { start: "04:30", end: "05:00", solat: true, text: "Solat Subuh, minum air putih (gelas 1), stretching ringan 10 menit." },
  { start: "05:00", end: "06:30", text: "Mandi, rapikan meja belajar, sarapan bergizi, time-blocking target materi hari ini." },
  { start: "06:30", end: "09:00", slot: "sesi1", text: "Belajar UAS Sesi 1 (Matkul Prioritas 1 — fokus materi berat/konsep)." },
  { start: "09:00", end: "09:30", text: "Istirahat, minum air, peregangan mata & badan." },
  { start: "09:30", end: "11:30", slot: "sesi2", text: "Belajar UAS Sesi 2 (Latihan soal / praktik koding / rangkum poin penting)." },
  { start: "11:30", end: "13:00", solat: true, text: "Persiapan & Solat Zuhur, makan siang bergizi, power nap / istirahat." },
  { start: "13:00", end: "15:00", slot: "sesi3", text: "Belajar UAS Sesi 3 (Matkul Prioritas 2 / review materi sebelumnya)." },
  { start: "15:00", end: "15:45", solat: true, text: "Persiapan & Solat Asar." },
  { start: "15:45", end: "16:05", text: "Olahraga ringan 15–20 menit." },
  { start: "16:05", end: "16:25", text: "Stimuller Bahasa Inggris (20 menit)." },
  { start: "16:25", end: "17:45", slot: "asar_konten", text: "Produksi & upload/schedule konten horor AI harian, lalu mandi sore." },
  { start: "17:45", end: "18:30", solat: true, text: "Persiapan & Solat Magrib." },
  { start: "18:30", end: "19:00", text: "Baca ringan naskah storytelling (10–15 menit, jaga alur saja) + catat pengeluaran hari ini." },
  { start: "19:00", end: "20:00", solat: true, text: "Solat Isya & makan malam." },
  { start: "20:00", end: "21:30", slot: "malam", text: "Review ringan rangkuman materi untuk ujian/besok (tanpa SKS/begadang)." },
  { start: "21:30", end: "22:15", text: "Baca buku 10–15 halaman, tulis to-do list besok, dan jurnal harian." },
  { start: "22:15", end: "22:30", text: "Siapkan keperluan besok (almamater/alat tulis jika besok ujian), taruh HP jauh dari kasur." },
  { start: "22:30", end: "23:00", text: "Wind-down tanpa layar → Tidur maksimal 23:00." }
];

const TEMPLATE_FASE1_UJIAN = [
  { start: "04:30", end: "06:30", solat: true, text: "Solat Subuh, stretching, minum air, mandi, sarapan, pakai dresscode UAS (jaket almamater, sepatu, pakaian sopan/berkerah), cek login Edlink." },
  { start: "06:30", end: "08:00", text: "Review kilat catatan penting (tidak belajar materi baru dari nol)." },
  { start: "08:00", end: "15:00", solat: true, slot: "uas", text: "Pelaksanaan UAS (sesuai jadwal kuliah/dosen, diselingi Solat Zuhur & makan siang)." },
  { start: "15:00", end: "17:45", solat: true, text: "Solat Asar → Olahraga ringan pelepas stres (15–20 mnt) → Stimuller 20 mnt → Upload/schedule konten horor AI." },
  { start: "17:45", end: "19:00", solat: true, slot: "magrib", text: "Solat Magrib, istirahat, catat pengeluaran harian." },
  { start: "19:00", end: "21:30", solat: true, slot: "malam", text: "Solat Isya, makan malam → Belajar fokus matkul ujian besok (20:00–21:30)." },
  { start: "21:30", end: "23:00", text: "Baca buku 10–15 halaman, to-do list & jurnal → HP jauh 22:30 → Tidur maks 23:00." }
];

const TEMPLATE_FASE2_WEEKDAY = [
  { start: "04:30", end: "05:00", solat: true, text: "Solat Subuh, minum air, stretching pagi 10 menit." },
  { start: "05:00", end: "06:30", text: "Mandi, rapikan meja & ruang kerja, sarapan bergizi, time-blocking pagi." },
  { start: "06:30", end: "07:00", text: "Latihan skill inti (30 menit/hari)." },
  { start: "07:00", end: "09:00", slot: "github", text: "Kerja Proyek / Tugas + commit GitHub harian (mulai 18 Jan) + dokumentasi proyek." },
  { start: "09:00", end: "09:30", text: "Istirahat & minum air." },
  { start: "09:30", end: "11:30", text: "Lanjut pengerjaan proyek / cek kualitas kerjaan sebelum submit." },
  { start: "11:30", end: "13:00", solat: true, text: "Solat Zuhur, makan siang bergizi, istirahat." },
  { start: "13:00", end: "13:15", slot: "nulis", text: "Latihan nulis (15 menit/hari) (mulai 18 Jan)." },
  { start: "13:15", end: "15:00", text: "Blok Konten: Produksi & upload konten horor AI + konten affiliate harian (atau edit stok dari batching Sabtu)." },
  { start: "15:00", end: "15:45", solat: true, text: "Persiapan & Solat Asar." },
  { start: "15:45", end: "16:05", text: "Olahraga 15–20 menit." },
  { start: "16:05", end: "16:25", text: "Stimuller Bahasa Inggris (20 menit)." },
  { start: "16:25", end: "17:45", text: "Latihan Serius Lomba Storytelling (deadline 16 Feb: intonasi, gestur, simulasi rekam bertahap), lalu mandi sore." },
  { start: "17:45", end: "18:30", solat: true, text: "Persiapan & Solat Magrib." },
  { start: "18:30", end: "19:00", text: "Blok Keuangan & Riset Ringan: Catat pengeluaran harian (aturan tunggu 24 jam), rapikan link/etalase affiliate, simpan referensi konten/riset lomba." },
  { start: "19:00", end: "20:00", solat: true, text: "Solat Isya & makan malam." },
  { start: "20:00", end: "21:30", slot: "malam_f2", text: "Waktu fleksibel / selesaikan tugas tertunda / webinar atau networking (jika ada jadwal)." },
  { start: "21:30", end: "22:15", text: "Baca buku 10–15 halaman, tulis to-do list besok, dan jurnal harian." },
  { start: "22:15", end: "22:30", text: "HP jauh dari kasur, matikan notifikasi." },
  { start: "22:30", end: "23:00", text: "Wind-down → Tidur maksimal 23:00." }
];

const TEMPLATE_FASE2_SABTU = [
  { start: "04:30", end: "07:00", solat: true, text: "Solat Subuh, stretching, rapikan kamar/meja, sarapan." },
  { start: "07:00", end: "11:30", text: "Batch Konten Mingguan (Sesi 1): Riset produk laris, isi bank ide 5 topik, tentukan 1 hook baru, produksi stok 5–7 video (horor AI & affiliate)." },
  { start: "11:30", end: "13:00", solat: true, text: "Solat Zuhur, makan siang, istirahat." },
  { start: "13:00", end: "15:00", text: "Batch Konten Mingguan (Sesi 2): Editing & jadwalkan stok video untuk Senin–Jumat." },
  { start: "15:00", end: "16:30", solat: true, text: "Solat Asar → Olahraga 20 menit → Stimuller 20 menit." },
  { start: "16:30", end: "21:30", solat: true, slot: "sabtu_malam", text: "Detoks Sosmed & Me-time (istirahat total dari kerjaan konten/koding, diselingi Solat Magrib, Isya, & makan malam)." },
  { start: "21:30", end: "23:00", text: "Baca buku 10–15 hal, jurnal, HP jauh 22:30 → Tidur maks 23:00." }
];

const TEMPLATE_FASE2_MINGGU = [
  { start: "04:30", end: "07:30", solat: true, text: "Solat Subuh, stretching, sarapan santai." },
  { start: "07:30", end: "10:00", text: "Evaluasi Mingguan & Analitik: Cek performa konten & FYP, susun jadwal upload minggu depan." },
  { start: "10:00", end: "11:30", text: "Cek Keuangan Mingguan: Cek saldo, pastikan uang jajan dan modal tetap terpisah, catat evaluasi belanja." },
  { start: "11:30", end: "13:00", solat: true, text: "Solat Zuhur, makan siang, istirahat." },
  { start: "13:00", end: "15:00", slot: "minggu_siang", text: "Review materi belajar/skill minggu ini + rapikan file proyek/portofolio." },
  { start: "15:00", end: "16:30", solat: true, text: "Solat Asar → Olahraga 20 menit → Stimuller 20 menit." },
  { start: "16:30", end: "21:30", solat: true, slot: "minggu_malam", text: "Waktu santai/keluarga (diselingi Solat Magrib, Isya, & makan malam)." },
  { start: "21:30", end: "23:00", text: "Baca buku 10–15 hal (selesaikan target 1 buku di akhir bulan), tulis to-do Senin, jurnal → Tidur maks 23:00." }
];

const DAILY_SPECIFICS = {
  1: { summary: "Sesi 1–2: PBO 2 | Sesi 3: Statistika", slots: { sesi1: "Fokus: PBO 2", sesi2: "Fokus: PBO 2", sesi3: "Fokus: Statistika" } },
  2: { summary: "Sesi 1–2: Pemrograman Web 1 | Sesi 3: Statistika | Asar: Stok 2–3 video horor AI", slots: { sesi1: "Fokus: Pemrograman Web 1", sesi2: "Fokus: Pemrograman Web 1", sesi3: "Fokus: Statistika", asar_konten: "Sekalian stok 2–3 video horor AI" } },
  3: { summary: "Sesi 1–2: RPL | Sesi 3: PKN", slots: { sesi1: "Fokus: RPL", sesi2: "Fokus: RPL", sesi3: "Fokus: PKN" } },
  4: { summary: "Sesi 1: PBO 2 | Sesi 2–3: Pemrograman Web 1 | Malam: Cicil Agama", slots: { sesi1: "Fokus: PBO 2", sesi2: "Fokus: Pemrograman Web 1", sesi3: "Fokus: Pemrograman Web 1", malam: "Cicil materi Agama" } },
  5: { summary: "H-1 UAS! Sesi 1–2: Pemantapan PBO 2 | Sesi 3: Review Statistika | Malam: Siapkan perlengkapan ujian besok", slots: { sesi1: "Pemantapan PBO 2", sesi2: "Pemantapan PBO 2", sesi3: "Review Statistika", malam: "Siapkan perlengkapan ujian besok (almamater, sepatu, Edlink)" } },
  6: { summary: "UAS PBO 2 | Malam: Fokus Statistika & Web 1", slots: { uas: "Hari ini: UAS PBO 2", malam: "Fokus belajar Statistika & Pemrograman Web 1" } },
  7: { summary: "UAS Statistika & Pemrograman Web 1 | Malam: Fokus PKN", slots: { uas: "Hari ini: UAS Statistika & Pemrograman Web 1", malam: "Fokus belajar PKN" } },
  8: { summary: "UAS PKN | Malam: Istirahat pasca-ujian minggu 1", slots: { uas: "Hari ini: UAS PKN", malam: "Istirahat pasca-ujian minggu 1" } },
  9: { summary: "Sesi 1–2: Agama & RPL | Sesi 3: Batch ringan 3–4 video horor AI", slots: { sesi1: "Fokus: Agama & RPL", sesi2: "Fokus: Agama & RPL", sesi3: "Batch ringan 3–4 video horor AI" } },
  10: { summary: "Sesi 1–2: Pemantapan Agama | Sesi 3: Review RPL", slots: { sesi1: "Pemantapan Agama", sesi2: "Pemantapan Agama", sesi3: "Review RPL" } },
  11: { summary: "UAS Agama | Malam: Pemantapan final RPL", slots: { uas: "Hari ini: UAS Agama", malam: "Pemantapan final RPL" } },
  12: { summary: "UAS RPL (Hari Terakhir!) | Magrib: Sisihkan tabungan & cek dana darurat | Malam: Tulis to-do awal Fase 2", slots: { uas: "Hari ini: UAS RPL (Hari Terakhir UAS!)", magrib: "Sisihkan tabungan & cek dana darurat", malam: "Tulis to-do awal Fase 2 (Mode Mandala Chart)" } },
  28: { summary: "Mode Penuh Mandala Chart + Agenda Akhir Bulan: Update CV, LinkedIn, & portofolio (28–31 Jan)", slots: { malam_f2: "Cicil update CV, LinkedIn, & portofolio (28–31 Jan)" } },
  29: { summary: "Mode Penuh Mandala Chart + Agenda Akhir Bulan: Update CV, LinkedIn, & portofolio (28–31 Jan)", slots: { malam_f2: "Cicil update CV, LinkedIn, & portofolio (28–31 Jan)" } },
  30: { summary: "Hari Batching & Detoks + Khusus 30 Jan (18:30–19:30): Rekap komisi affiliate & arus kas Januari + Update CV/LinkedIn", slots: { sabtu_malam: "Khusus 18:30–19:30: Rekap komisi affiliate & arus kas Januari" } },
  31: { summary: "Hari Review & Reset + Update CV/LinkedIn/Portofolio + 20:00–21:30: Refleksi bulanan Januari & kunci target Februari", slots: { minggu_siang: "Khusus 28–31 Jan: Update CV, LinkedIn, & portofolio", minggu_malam: "Khusus 20:00–21:30: Refleksi diri bulanan Januari & kunci target Februari" } }
};

// =========================================================
// STATE & HELPERS
// =========================================================
const STORAGE_KEY = "jadwal_jan2027_checks_v1";
const CUSTOM_KEY = "jadwal_jan2027_custom_v1";
const THEME_KEY = "jadwal_jan2027_theme";

function getTodayInJan2027() {
  const now = new Date();
  if (now.getFullYear() === 2027 && now.getMonth() === 0) return now.getDate();
  return 1;
}

let selectedDay = getTodayInJan2027();
let checksData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let customTasksData = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "{}");
let remindersEnabled = false;
let lastNotifiedKey = "";

function pad(n) { return String(n).padStart(2, "0"); }
function dateKey(day) { return `2027-01-${pad(day)}`; }

function getDayInfo(day) {
  const d = new Date(2027, 0, day);
  const dow = d.getDay();
  const dayName = HARI_ID[dow];
  let phase, typeLabel, badgeClass, template;

  if (day <= 12) {
    phase = 1;
    if (EXAM_DAYS.includes(day)) {
      typeLabel = "Hari Ujian (UAS)"; badgeClass = "badge-uas"; template = TEMPLATE_FASE1_UJIAN;
    } else {
      typeLabel = "Hari Belajar UAS"; badgeClass = "badge-study"; template = TEMPLATE_FASE1_BELAJAR;
    }
  } else {
    phase = 2;
    if (dow === 6) {
      typeLabel = "Sabtu — Batching & Detoks"; badgeClass = "badge-weekend"; template = TEMPLATE_FASE2_SABTU;
    } else if (dow === 0) {
      typeLabel = "Minggu — Review & Reset"; badgeClass = "badge-weekend"; template = TEMPLATE_FASE2_MINGGU;
    } else {
      typeLabel = day <= 17 ? "Fase 2 (4 Habit Jangkar)" : "Fase 2 (Mode Penuh)";
      badgeClass = "badge-mandala";
      template = TEMPLATE_FASE2_WEEKDAY;
    }
  }

  const spec = DAILY_SPECIFICS[day] || {};
  const items = template.map((item, idx) => {
    let subnote = (spec.slots && item.slot && spec.slots[item.slot]) ? spec.slots[item.slot] : "";
    let tag = "";
    if (phase === 2 && day >= 13 && day <= 17) {
      if (item.slot === "github") tag = "Commit GitHub mulai 18 Jan";
      if (item.slot === "nulis") tag = "Opsional s.d. 17 Jan";
    }
    return { ...item, id: `t_${idx}`, subnote, tag };
  });

  let bannerTitle = "", bannerText = "";
  if (phase === 1) {
    bannerTitle = EXAM_DAYS.includes(day) ? "🎯 Fokus Hari Ujian" : "📚 Fokus Belajar Hari Ini";
    bannerText = spec.summary || "Fokus persiapan UAS. Habit berat (GitHub, affiliate harian, nulis 15 mnt) ditahan dulu.";
  } else if (day >= 13 && day <= 17) {
    bannerTitle = "⚓ Transisi Fase 2 (13–17 Jan)";
    bannerText = spec.summary || "Kunci 4 habit jangkar dulu: tidur maks 23:00, Stimuller 20 mnt, konten horor AI + affiliate, dan latihan storytelling.";
  } else {
    bannerTitle = "🚀 Mode Penuh Mandala Chart (18–31 Jan)";
    bannerText = spec.summary || "Semua habit aktif termasuk commit GitHub harian & latihan nulis 15 menit.";
  }

  return { day, dow, dayName, phase, typeLabel, badgeClass, isExam: EXAM_DAYS.includes(day), items, bannerTitle, bannerText };
}

function getDayCompletionPct(day) {
  const info = getDayInfo(day);
  const key = dateKey(day);
  const dayChecks = checksData[key] || {};
  const customs = customTasksData[key] || [];
  let done = 0;
  info.items.forEach((it) => { if (dayChecks[it.id]) done++; });
  customs.forEach((ct) => { if (ct.done) done++; });
  const total = info.items.length + customs.length;
  return total ? Math.round((done / total) * 100) : 0;
}

function computeStreaks() {
  const pcts = {};
  let totalConsistentDays = 0;
  let bestStreak = 0;
  let running = 0;

  for (let d = 1; d <= 31; d++) {
    const p = getDayCompletionPct(d);
    pcts[d] = p;
    if (p >= STREAK_THRESHOLD) {
      totalConsistentDays++;
      running++;
      if (running > bestStreak) bestStreak = running;
    } else {
      running = 0;
    }
  }

  const today = getTodayInJan2027();
  let currentStreak = 0;
  let cursor = pcts[today] >= STREAK_THRESHOLD ? today : today - 1;
  while (cursor >= 1 && pcts[cursor] >= STREAK_THRESHOLD) {
    currentStreak++;
    cursor--;
  }

  return { pcts, currentStreak, bestStreak, totalConsistentDays };
}

function timeToMins(str) {
  const [h, m] = str.split(":").map(Number);
  return h * 60 + m;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.38);
    });
  } catch (e) {}
}

// =========================================================
// RENDER UI
// =========================================================
function renderStreakCard(stats) {
  document.getElementById("streakCurrent").textContent = `🔥 ${stats.currentStreak}`;
  document.getElementById("streakBest").textContent = `🏆 ${stats.bestStreak}`;
  document.getElementById("streakDays").textContent = `${stats.totalConsistentDays}/31`;

  const todayPct = stats.pcts[selectedDay] || 0;
  const hint = document.getElementById("streakHint");
  if (todayPct === 100) {
    hint.innerHTML = `🎉 Mantap! <strong>100% selesai</strong> di tanggal ${selectedDay} Jan — streak aman!`;
  } else if (todayPct >= STREAK_THRESHOLD) {
    hint.innerHTML = `🔥 Streak tanggal ${selectedDay} Jan <strong>SUDAH NYALA</strong> (${todayPct}%). Gas terus!`;
  } else {
    hint.innerHTML = `Capai minimal <strong>${STREAK_THRESHOLD}% checklist</strong> hari ini (saat ini ${todayPct}%) untuk menyalakan streak 🔥`;
  }
}

function renderDateStrip(stats) {
  const strip = document.getElementById("dateStrip");
  strip.innerHTML = "";
  for (let d = 1; d <= 31; d++) {
    const dt = new Date(2027, 0, d);
    const shortDay = HARI_ID[dt.getDay()].slice(0, 3);
    const pct = stats.pcts[d] || 0;
    const pill = document.createElement("button");
    pill.className =
      "day-pill" +
      (d === selectedDay ? " selected" : "") +
      (EXAM_DAYS.includes(d) ? " exam" : "") +
      (pct === 100 ? " perfect" : pct >= STREAK_THRESHOLD ? " streak-hit" : "");
    pill.innerHTML = `<span>${shortDay}</span><span class="d-num">${d}</span><span class="d-dot"></span>`;
    pill.onclick = () => { selectedDay = d; renderAll(); };
    strip.appendChild(pill);
  }
  const activePill = strip.children[selectedDay - 1];
  if (activePill) activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

function buildGCalUrl(day, item) {
  const dStr = `202701${pad(day)}`;
  const s = item.start.replace(":", "") + "00";
  const e = item.end.replace(":", "") + "00";
  const title = encodeURIComponent(item.subnote ? `${item.subnote} — ${item.text.slice(0, 45)}` : item.text.slice(0, 65));
  const details = encodeURIComponent(item.text + (item.subnote ? `\nCatatan: ${item.subnote}` : ""));
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dStr}T${s}/${dStr}T${e}&details=${details}&ctz=Asia/Jakarta`;
}

function renderAll() {
  const info = getDayInfo(selectedDay);
  const key = dateKey(selectedDay);
  const dayChecks = checksData[key] || {};
  const stats = computeStreaks();

  renderStreakCard(stats);

  document.getElementById("dateTitle").textContent = `${info.dayName}, ${info.day} Januari 2027`;
  document.getElementById("dateSub").textContent = `Fase ${info.phase} • ${info.typeLabel}`;
  document.getElementById("btnPrev").disabled = selectedDay <= 1;
  document.getElementById("btnNext").disabled = selectedDay >= 31;

  const badge = document.getElementById("phaseBadge");
  badge.className = `phase-badge ${info.badgeClass}`;
  badge.textContent = info.phase === 1
    ? (info.isExam ? "FASE 1 • HARI UAS" : "FASE 1 • BELAJAR UAS")
    : "FASE 2 • MANDALA CHART";

  const banner = document.getElementById("highlightBanner");
  banner.className = "highlight-banner" + (info.isExam ? " exam-banner" : "");
  let bannerHtml = `<strong>${info.bannerTitle}</strong><div>${info.bannerText}</div>`;
  if (info.isExam) {
    bannerHtml += `
      <div class="uas-checklist">
        <strong>Checklist Wajib UAS FTID UBS:</strong> Jaket almamater, sepatu, pakaian sopan/berkerah (non-kaos oblong). Presensi: <a href="https://siakad.ubs.ac.id/gate/menu" target="_blank" rel="noopener">Edlink SIAKAD UBS ↗</a>
      </div>`;
  }
  banner.innerHTML = bannerHtml;

  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const isViewingToday = (now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === selectedDay);

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let doneCount = 0;
  info.items.forEach((item) => {
    const isDone = !!dayChecks[item.id];
    if (isDone) doneCount++;
    const isCurrent = isViewingToday && nowMins >= timeToMins(item.start) && nowMins < timeToMins(item.end);

    const el = document.createElement("div");
    el.className = "task-item" + (isDone ? " done" : "") + (isCurrent ? " current-block" : "");
    el.innerHTML = `
      <div class="check-wrap">
        <button class="custom-check" aria-label="Centang">${isDone ? "✓" : ""}</button>
      </div>
      <div class="task-body">
        <div class="task-meta">
          <span class="time-badge">${item.start} – ${item.end}</span>
          ${item.solat ? '<span class="tag-solat">🕌 Solat</span>' : ""}
          ${isCurrent ? '<span class="tag-live">SEKARANG</span>' : ""}
          ${item.tag ? `<span class="tag-note">${item.tag}</span>` : ""}
        </div>
        <div class="task-text">${item.text}</div>
        ${item.subnote ? `<div class="task-subnote">📌 ${item.subnote}</div>` : ""}
      </div>
      <a class="gcal-mini" href="${buildGCalUrl(selectedDay, item)}" target="_blank" rel="noopener" title="Tambah ke Google Calendar">+Cal</a>
    `;

    const toggle = () => {
      const prevPct = getDayCompletionPct(selectedDay);
      if (!checksData[key]) checksData[key] = {};
      checksData[key][item.id] = !checksData[key][item.id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checksData));
      const newPct = getDayCompletionPct(selectedDay);
      if (prevPct < STREAK_THRESHOLD && newPct >= STREAK_THRESHOLD) {
        playChime();
        showToast("🔥 Streak hari ini nyala! Pertahankan konsistensi!");
      }
      renderAll();
    };

    el.querySelector(".custom-check").onclick = toggle;
    el.querySelector(".task-body").onclick = toggle;
    list.appendChild(el);
  });

  const customList = document.getElementById("customTaskList");
  customList.innerHTML = "";
  const customs = customTasksData[key] || [];
  customs.forEach((ct, idx) => {
    if (ct.done) doneCount++;
    const el = document.createElement("div");
    el.className = "task-item" + (ct.done ? " done" : "");
    el.innerHTML = `
      <div class="check-wrap"><button class="custom-check">${ct.done ? "✓" : ""}</button></div>
      <div class="task-body"><div class="task-text">${ct.text}</div></div>
      <button class="del-btn" title="Hapus">✕</button>
    `;
    const toggleC = () => {
      customs[idx].done = !customs[idx].done;
      customTasksData[key] = customs;
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customTasksData));
      renderAll();
    };
    el.querySelector(".custom-check").onclick = toggleC;
    el.querySelector(".task-body").onclick = toggleC;
    el.querySelector(".del-btn").onclick = () => {
      customs.splice(idx, 1);
      customTasksData[key] = customs;
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customTasksData));
      renderAll();
    };
    customList.appendChild(el);
  });

  const total = info.items.length + customs.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  document.getElementById("progressText").textContent = `${doneCount} / ${total} (${pct}%)`;
  document.getElementById("progressFill").style.width = `${pct}%`;

  renderDateStrip(stats);
  updateLiveClock();
}

// =========================================================
// LIVE CLOCK & PENGINGAT BROWSER
// =========================================================
function updateLiveClock() {
  const now = new Date();
  const h = pad(now.getHours()), m = pad(now.getMinutes()), s = pad(now.getSeconds());
  document.getElementById("liveClock").textContent = `${h}:${m}:${s} WIB`;

  const info = getDayInfo(selectedDay);
  const nowMins = now.getHours() * 60 + now.getMinutes();
  let currentItem = null, nextItem = null;

  for (const item of info.items) {
    const sm = timeToMins(item.start), em = timeToMins(item.end);
    if (nowMins >= sm && nowMins < em) currentItem = item;
    else if (sm > nowMins && !nextItem) nextItem = item;
  }

  const nowLabel = document.getElementById("nowLabel");
  const nowTask = document.getElementById("nowTask");
  const nowNext = document.getElementById("nowNext");

  if (currentItem) {
    nowLabel.textContent = `Sedang Berjalan (${currentItem.start} – ${currentItem.end})`;
    nowTask.textContent = currentItem.subnote ? `${currentItem.subnote} — ${currentItem.text}` : currentItem.text;
  } else if (nowMins < timeToMins("04:30")) {
    nowLabel.textContent = "Waktu Istirahat / Dini Hari";
    nowTask.textContent = "Persiapan bangun Subuh jam 04:30.";
  } else {
    nowLabel.textContent = "Batas Tidur (23:00)";
    nowTask.textContent = "Waktunya tidur maksimal pukul 23:00. Jangan begadang!";
  }

  if (nextItem) {
    const diff = timeToMins(nextItem.start) - nowMins;
    const hrs = Math.floor(diff / 60), mins = diff % 60;
    const cd = hrs > 0 ? `${hrs} jam ${mins} mnt lagi` : `${mins} menit lagi`;
    nowNext.textContent = `Berikutnya ${nextItem.start} (${cd}): ${nextItem.text.slice(0, 58)}${nextItem.text.length > 58 ? "…" : ""}`;
  } else {
    nowNext.textContent = "Semua jadwal hari ini sudah selesai. Istirahat yang cukup!";
  }

  if (remindersEnabled) {
    const todayInfo = getDayInfo(getTodayInJan2027());
    const hhmm = `${h}:${m}`;
    for (const item of todayInfo.items) {
      const notifKey = `${dateKey(todayInfo.day)}_${item.start}`;
      if (item.start === hhmm && lastNotifiedKey !== notifKey) {
        lastNotifiedKey = notifKey;
        playChime();
        const body = item.subnote ? `${item.subnote} — ${item.text}` : item.text;
        showToast(`⏰ ${item.start}: ${body.slice(0, 60)}`);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification(`Jadwal ${item.start} – ${item.end}`, { body });
        }
      }
    }
  }
}

// =========================================================
// EXPORT .ICS (ALARM KALENDER HP)
// =========================================================
function exportDayToIcs() {
  const info = getDayInfo(selectedDay);
  const dStr = `202701${pad(selectedDay)}`;
  let ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//JadwalJan2027//ID", "CALSCALE:GREGORIAN"];
  info.items.forEach((item, idx) => {
    const s = item.start.replace(":", "") + "00", e = item.end.replace(":", "") + "00";
    const summary = ((item.subnote ? `[${item.subnote}] ` : "") + item.text).replace(/[,;\n]/g, " ");
    ics.push(
      "BEGIN:VEVENT", `UID:jan2027-${dStr}-${idx}@jadwal.local`,
      `DTSTART;TZID=Asia/Jakarta:${dStr}T${s}`, `DTEND;TZID=Asia/Jakarta:${dStr}T${e}`,
      `SUMMARY:${summary.slice(0, 120)}`, `DESCRIPTION:${summary}`,
      "BEGIN:VALARM", "TRIGGER:-PT5M", "ACTION:DISPLAY", "DESCRIPTION:Pengingat Jadwal 5 menit lagi", "END:VALARM",
      "END:VEVENT"
    );
  });
  ics.push("END:VCALENDAR");
  const blob = new Blob([ics.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `jadwal-2027-01-${pad(selectedDay)}.ics`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`File jadwal ${selectedDay} Jan (.ics) diunduh!`);
}

// =========================================================
// EVENT LISTENERS & INIT
// =========================================================
document.getElementById("btnPrev").onclick = () => { if (selectedDay > 1) { selectedDay--; renderAll(); } };
document.getElementById("btnNext").onclick = () => { if (selectedDay < 31) { selectedDay++; renderAll(); } };
document.getElementById("btnToday").onclick = () => { selectedDay = getTodayInJan2027(); renderAll(); showToast("Kembali ke tanggal hari ini"); };
document.getElementById("btnExportIcs").onclick = exportDayToIcs;

document.getElementById("btnResetDay").onclick = () => {
  if (confirm(`Reset semua centangan untuk tanggal ${selectedDay} Januari 2027?`)) {
    delete checksData[dateKey(selectedDay)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checksData));
    renderAll();
    showToast("Centangan hari ini direset");
  }
};

document.getElementById("btnAddCustom").onclick = () => {
  const input = document.getElementById("customInput");
  const val = input.value.trim();
  if (!val) return;
  const key = dateKey(selectedDay);
  if (!customTasksData[key]) customTasksData[key] = [];
  customTasksData[key].push({ text: val, done: false });
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customTasksData));
  input.value = "";
  renderAll();
};

document.getElementById("customInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") document.getElementById("btnAddCustom").click();
});

const btnReminder = document.getElementById("btnReminder");
btnReminder.onclick = async () => {
  if (!remindersEnabled) {
    if ("Notification" in window && Notification.permission === "default") await Notification.requestPermission();
    remindersEnabled = true;
    btnReminder.classList.add("active");
    document.getElementById("reminderLabel").textContent = "Aktif";
    playChime();
    showToast("Pengingat aktif (bunyi & notif saat tab dibuka)");
  } else {
    remindersEnabled = false;
    btnReminder.classList.remove("active");
    document.getElementById("reminderLabel").textContent = "Pengingat";
    showToast("Pengingat browser dimatikan");
  }
};

const btnTheme = document.getElementById("btnTheme");
if (localStorage.getItem(THEME_KEY) === "light") {
  document.body.classList.add("light");
  btnTheme.textContent = "☀️";
}
btnTheme.onclick = () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  btnTheme.textContent = isLight ? "☀️" : "🌙";
};

renderAll();
setInterval(updateLiveClock, 1000);
