/* ===================================================
   SD Negeri Budi Asih
   app.js (Versi Final 2025)
   =================================================== */

// ------------------------------
// 🔹 Navigasi Halaman (SPA)
// ------------------------------
const pages = document.querySelectorAll(".page");
const navBtns = document.querySelectorAll("nav button, .btn[data-page]");
const mainNav = document.getElementById("mainNav");
const mobileToggle = document.getElementById("mobileToggle");

function goTo(pageId) {
  pages.forEach(p => {
    p.classList.remove("active");
    p.style.display = "none";
  });

  const target = document.getElementById(pageId);
  if (target) {
    target.style.display = "block";
    void target.offsetWidth; // reset animasi
    target.classList.add("active");
  }



  navBtns.forEach(b => b.classList.toggle("active", b.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Navigasi klik
navBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    goTo(page);
    // 🔸 Tutup menu mobile setelah klik
    if (window.innerWidth < 900) {
      mainNav.style.display = "none";
    }
  });
});

// Default ke Beranda
goTo("home");

// ==========================
//  Klik judul menuju Beranda
// ==========================
const homeLink = document.getElementById("homeLink");
if (homeLink) {
  homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    // Hilangkan semua aktif
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    document.getElementById("home").classList.add("active");

    // Ubah tombol navigasi aktif
    document.querySelectorAll("nav button").forEach((b) => b.classList.remove("active"));
    document.querySelector('nav button[data-page="home"]').classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ------------------------------
// 🔹 Tombol Menu Mobile
// ------------------------------
mobileToggle.addEventListener("click", () => {
  if (mainNav.style.display === "flex") {
    mainNav.style.display = "none";
  } else {
    mainNav.style.display = "flex";
    mainNav.style.flexDirection = "column";
    mainNav.style.position = "absolute";
    mainNav.style.top = "70px";
    mainNav.style.right = "16px";
    mainNav.style.background = "linear-gradient(90deg, var(--primary), var(--secondary))";
    mainNav.style.padding = "10px";
    mainNav.style.borderRadius = "10px";
    mainNav.style.zIndex = "9999";
  }
});

// ------------------------------
// 🔹 Tahun Otomatis di Footer
// ------------------------------
document.getElementById("year").textContent = new Date().getFullYear();

// ------------------------------
// 🔹 Slider Otomatis di Beranda
// ------------------------------
let currentSlide = 0;
function changeSlide() {
  const slides = document.querySelectorAll(".hero-slider .slide");
  if (!slides.length) return;
  slides.forEach(s => s.classList.remove("active"));
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}
setInterval(changeSlide, 5000); // 5 detik

// ------------------------------
// 🔹 Data Berita Sekolah
// ------------------------------
const sampleNews = [
  { id: 1, title: "Penilaian Sumatif Akhir Semester (PSAS)", date: "1 s.d 13 Desember 2025", tag: "Informasi", excerpt: "Prakiraan Penilaian Sumatif Akhir Semester (PSAS)." },
  { id: 2, title: "Penetapan Rapor Semester 1", date: "22 Desember 2025", tag: "Informasi", excerpt: "Penetapan Rapor Semester 1." },
];

function renderNews() {
  const el = document.getElementById("newsList");
  if (!el) return;
  el.innerHTML = sampleNews
    .map(
      n => `
      <div class="list-item">
        <img src="images/berita1.jpg" alt="${n.title}">
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;">
            <div><span class="tag">${n.tag}</span><strong style="display:block;margin-top:6px">${n.title}</strong></div>
            <div class="muted">${n.date}</div>
          </div>
          <div class="muted" style="margin-top:8px">${n.excerpt}</div>
        </div>
      </div>`
    )
    .join("");
}
renderNews();

// ------------------------------
// 🔹 Galeri Foto & Video
// ------------------------------
const sampleGallery = [
  { type: "img", src: "images/bg3.jpg" },
  { type: "img", src: "images/guru54.jpg" },
  { type: "img", src: "images/siswa62.jpg" },
  { type: "img", src: "images/siswa60.jpg" },
  { type: "img", src: "images/guru45.jpg" },
];

// Render ke HTML
function renderGallery() {
  const g = document.getElementById("galleryGrid");
  g.innerHTML = sampleGallery
    .map(it => `<img src="${it.src}" alt="${it.alt}" loading="lazy" data-full="${it.src}">`)
    .join("");

  g.querySelectorAll("img[data-full]").forEach(img => {
    img.addEventListener("click", () => {
      openLightbox(`<img src="${img.dataset.full}" style="max-width:100%;height:auto;display:block">`);
    });
  });
}
renderGallery();

// ------------------------------
// 🔹 Guru & Tenaga Pendidik
// ------------------------------
const sampleTeachers = [
  { name: "Azka Maulana RY Haryadi", role: "TAS", photo: "images/kang-azka.png" },
  { name: "Yeti Nuraeni, S.Pd.", role: "Guru Kelas 6", photo: "" },
  { name: "Dewi Kuraeni, S.Pd, SD.", role: "Guru Kelas 1", photo: "" },
  { name: "Ance Ratna S.S, M.Pd.", role: "Guru PJOK", photo: "" },
  { name: "Mohammad Romdon. H, S.Pd.", role: "Guru PABP (PAI)", photo: "" },
  { name: "Endang Laelasari, S.Pd.", role: "Guru Kelas 4", photo: "" },
  { name: "Sulastri", role: "Guru Kelas 2", photo: "" },
  { name: "Sadiah Siti Nurhasanah", role: "Guru Kelas 3", photo: "" },
  { name: "Hari Aria.S", role: "Guru Kelas 5", photo: "" },
  { name: "Wahyudin", role: "Penjaga Sekolah", photo: "" }
];

// ===================================================
// 🎓 ALUMNI GURU & TENAGA KEPENDIDIKAN
// ===================================================
const alumniData = [
  {
    name: "Ibu Ade",
    role: "Guru kelas 2 (1983–2024)",
    photo: "images/alumni1.jpg"
  },
  {
    name: "Ibu Dede",
    role: "Guru Kelas 5 (2020–2024)",
    photo: "images/alumni2.jpg"
  },
];

const alumniContainer = document.getElementById("alumniList");

if (alumniContainer) {
  alumniData.forEach(alumni => {
    const div = document.createElement("div");
    div.className = "teacher";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.innerHTML = alumni.photo
      ? `<img src="${alumni.photo}" alt="${alumni.name}">`
      : `<span>${alumni.name.charAt(0)}</span>`;

    const info = document.createElement("div");
    info.innerHTML = `<strong>${alumni.name}</strong><br><span class="muted">${alumni.role}</span>`;

    div.appendChild(avatar);
    div.appendChild(info);
    alumniContainer.appendChild(div);
  });
}

function renderTeachers() {
  const t = document.getElementById("teachersList");
  if (!t) return;
  t.innerHTML = sampleTeachers
    .map(tc => `
      <div class="teacher card">
        <div class="avatar">
          <img src="${tc.photo}" alt="${tc.name}">
        </div>
        <div style="flex:1">
          <strong>${tc.name}</strong>
          <div class="muted">${tc.role}</div>
        </div>
      </div>
    `)
    .join("");
}
renderTeachers();

// ===================================================
// 👩‍🏫 PROFIL KEPALA SEKOLAH DARI MASA KE MASA
// ===================================================
const kepsekData = [
  {
    name: "Ibu Hj. Nurmaya",
    period: "1984 – 1995",
    photo: "images/kepsek1.jpg",
    note: "Kepala sekolah pertama yang meletakkan dasar pengembangan pendidikan di SD Negeri Budi Asih."
  },
  {
    name: "Bapak Nandang",
    period: "1984 – 1995",
    photo: "images/kepsek1.jpg",
    note: "Kepala sekolah pertama yang meletakkan dasar pengembangan pendidikan di SD Negeri Budi Asih."
  },
  {
    name: "Ibu Euis",
    period: "1996 – 2010",
    photo: "images/kepsek2.jpg",
    note: "Mengembangkan program literasi dan peningkatan prestasi akademik siswa."
  },
  {
    name: "Bapak Jajang ",
    period: "2011 – 2023",
    photo: "images/kepsek3.jpg",
    note: "Berhasil membawa sekolah meraih akreditasi A (Unggul)."
  },
  {
    name: "Hj. Nani Rohaeni, S.Ag., M.Pd.",
    period: "2023 – Sekarang",
    photo: "images/kepsek4.jpg",
    note: "Mendorong digitalisasi pembelajaran dan penguatan karakter siswa."
  }
];

const kepsekContainer = document.getElementById("kepsekList");

if (kepsekContainer) {
  kepsekData.forEach(kepsek => {
    const div = document.createElement("div");
    div.className = "teacher";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.innerHTML = kepsek.photo
      ? `<img src="${kepsek.photo}" alt="${kepsek.name}">`
      : `<span>${kepsek.name.charAt(0)}</span>`;

    const info = document.createElement("div");
    info.innerHTML = `
      <strong>${kepsek.name}</strong><br>
      <span class="muted">Periode: ${kepsek.period}</span><br>
      <em style="font-size:0.9rem;color:#333;">${kepsek.note}</em>
    `;

    div.appendChild(avatar);
    div.appendChild(info);
    kepsekContainer.appendChild(div);
  });
}

// ------------------------------
// 🔹 Kalender Akademik
// ------------------------------
const sampleEvents = [
  { date: "2025-07-14", title: "Pembukaan Tahun Ajaran Baru", desc: "Upacara pembukaan." },
  { date: "2025-08-22", title: "Pentas Seni", desc: "Pentas seni tahunan siswa." },
  { date: "2025-12-20", title: "Libur Semester", desc: "Awal liburan sekolah." }
];

function renderCalendar(date = new Date()) {
  const cg = document.getElementById("calendarGrid");
  if (!cg) return;
  cg.innerHTML = "";
  const year = date.getFullYear(),
    month = date.getMonth();
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  days.forEach(d => {
    const el = document.createElement("div");
    el.className = "muted";
    el.style.fontWeight = "700";
    el.style.textAlign = "center";
    el.textContent = d;
    cg.appendChild(el);
  });

  const first = new Date(year, month, 1),
    start = first.getDay();
  for (let i = 0; i < start; i++) {
    const blank = document.createElement("div");
    blank.className = "cal-day";
    blank.style.background = "transparent";
    cg.appendChild(blank);
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const el = document.createElement("div");
    el.className = "cal-day";
    el.innerHTML = `<div class="date">${d}</div>`;
    sampleEvents
      .filter(ev => ev.date === dateStr)
      .forEach(ev => {
        const pill = document.createElement("div");
        pill.className = "event-pill";
        pill.textContent = ev.title;
        pill.title = ev.desc;
        el.appendChild(pill);
      });
    el.addEventListener("click", () => {
      const evs = sampleEvents.filter(ev => ev.date === dateStr);
      if (evs.length) {
        Swal.fire({
          title: `Acara ${d} ${date.toLocaleString("id-ID", { month: "long" })}`,
          html: evs.map(e => `<b>${e.title}</b><br>${e.desc}`).join("<hr>"),
          icon: "info",
          confirmButtonColor: "#4caf50"
        });
      }
    });
    cg.appendChild(el);
  }
}
renderCalendar(new Date());

// ------------------------------
// 🔹 PPDB Online + Ekspor CSV
// ------------------------------
const ppdbForm = document.getElementById("ppdbForm");
if (ppdbForm) {
  ppdbForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      id: Date.now(),
      name: document.getElementById("reg_name").value,
      parent: document.getElementById("reg_parent").value,
      phone: document.getElementById("reg_phone").value,
      dob: document.getElementById("reg_dob").value,
      grade: document.getElementById("reg_grade").value,
      notes: document.getElementById("reg_notes").value
    };
    const list = JSON.parse(localStorage.getItem("ppdb_list") || "[]");
    list.push(data);
    localStorage.setItem("ppdb_list", JSON.stringify(list));

    Swal.fire("Pendaftaran Berhasil!", "Data tersimpan di browser Anda.", "success");
    e.target.reset();
  });
}

// Tombol Ekspor CSV
document.getElementById("exportBtn")?.addEventListener("click", () => {
  const list = JSON.parse(localStorage.getItem("ppdb_list") || "[]");
  if (!list.length) {
    Swal.fire("Tidak Ada Data", "Belum ada data pendaftaran tersimpan.", "info");
    return;
  }
  const header = ["Nama", "Wali", "Telepon", "Tanggal Lahir", "Kelas", "Alamat"];
  const rows = list.map(d => [d.name, d.parent, d.phone, d.dob, d.grade, d.notes]);
  const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(";")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data_ppdb_sd_budi_asih.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// ------------------------------
// 🔹 Form Kontak Sekolah
// ------------------------------
document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const msg = {
    id: Date.now(),
    name: document.getElementById("ct_name").value,
    email: document.getElementById("ct_email").value,
    subject: document.getElementById("ct_subject").value,
    message: document.getElementById("ct_message").value
  };
  const msgs = JSON.parse(localStorage.getItem("site_messages") || "[]");
  msgs.push(msg);
  localStorage.setItem("site_messages", JSON.stringify(msgs));

  Swal.fire("Pesan Terkirim!", "Terima kasih atas tanggapan Anda.", "success");
  e.target.reset();
});

// ------------------------------
// 🔹 Lightbox Galeri
// ------------------------------
function openLightbox(html) {
  const lb = document.getElementById("lightbox");
  const inner = document.getElementById("lightboxInner");
  inner.innerHTML = html + `<div style="text-align:center;padding:10px;"><button onclick="closeLightbox()" class="btn">Tutup</button></div>`;
  lb.style.display = "grid";
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
  document.getElementById("lightboxInner").innerHTML = "";
}

// ------------------------------
// 🔹 Mode Gelap (Dark Mode)
// ------------------------------
const darkToggle = document.getElementById("darkModeToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    darkToggle.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Gelap";
    localStorage.setItem("darkMode", isDark);
  });

  // Restore preferensi user
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    darkToggle.textContent = "☀️ Mode Terang";
  }
}

// ===================================================
// 📅 KALENDER AKADEMIK OTOMATIS + HARI LIBUR MERAH
// ===================================================

// Daftar hari libur nasional (bisa disesuaikan)
const holidays = {
  "1-1": "Tahun Baru Masehi",
  "10-3": "Isra Miraj",
  "29-3": "Hari Raya Nyepi",
  "18-4": "Wafat Isa Almasih",
  "1-5": "Hari Buruh",
  "9-5": "Kenaikan Isa Almasih",
  "1-6": "Hari Lahir Pancasila",
  "17-8": "Hari Kemerdekaan RI",
  "31-10": "Maulid Nabi",
  "25-12": "Natal"
};

// Ambil elemen
const calendarGrid = document.getElementById("calendarGrid");
const monthTitle = document.getElementById("calendarMonth");
const btnPrev = document.getElementById("prevMonth");
const btnNext = document.getElementById("nextMonth");

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

// Fungsi untuk membuat kalender
function generateCalendar(month, year) {
  calendarGrid.innerHTML = "";
  const monthNames = [
    "Januari","Februari","Maret","April","Mei","Juni",
    "Juli","Agustus","September","Oktober","November","Desember"
  ];
  monthTitle.textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDay = firstDay.getDay(); // 0 = Minggu
  const totalDays = lastDay.getDate();

  // Buat slot kosong sebelum tanggal 1
  for (let i = 0; i < startDay; i++) {
    const empty = document.createElement("div");
    calendarGrid.appendChild(empty);
  }

  // Isi tanggal
  for (let date = 1; date <= totalDays; date++) {
    const day = document.createElement("div");
    day.className = "cal-day";

    const dayNum = document.createElement("div");
    dayNum.className = "date";
    dayNum.textContent = date;
    day.appendChild(dayNum);

    const key = `${date}-${month + 1}`;
    if (holidays[key]) {
      const event = document.createElement("div");
      event.className = "event-pill";
      event.textContent = holidays[key];
      event.style.background = "linear-gradient(90deg, #ff8a8a, #ffb3b3)";
      event.style.color = "#fff";
      event.style.fontWeight = "600";
      day.appendChild(event);
      day.style.borderColor = "#ffaaaa";
    }

    // Tandai hari ini
    if (
      date === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      day.style.background = "rgba(108, 207, 112, 0.25)";
      day.style.border = "2px solid var(--primary)";
    }

    calendarGrid.appendChild(day);
  }
}

// Tombol navigasi bulan
btnPrev.addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  generateCalendar(currentMonth, currentYear);
});

btnNext.addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  generateCalendar(currentMonth, currentYear);
});

// Auto-generate saat pertama kali
generateCalendar(currentMonth, currentYear);
