
// ==================================
// 1. MENU NAVIGASI
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const menuTerbuka = navLinks.classList.contains("show");

    menuToggle.textContent = menuTerbuka ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", menuTerbuka);
});

// Menutup menu setelah salah satu link diklik
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ==================================
// 2. FILTER PROYEK
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Mengaktifkan tombol yang diklik
        button.classList.add("active");

        const kategori = button.getAttribute("data-filter");

        // Menampilkan proyek berdasarkan kategori
        projectCards.forEach(function (card) {

            const kategoriProyek = card.getAttribute("data-category");

            if (kategori === "all" || kategori === kategoriProyek) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// ==================================
// 3. MODAL DETAIL PROYEK
// ==================================

const detailButtons = document.querySelectorAll(".detail-btn");
const projectModal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

// Membuka detail proyek
detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const judul = button.getAttribute("data-title");
        const deskripsi = button.getAttribute("data-description");

        modalTitle.textContent = judul;
        modalDescription.textContent = deskripsi;

        projectModal.classList.add("show");

    });

});

// Menutup modal dengan tombol X
closeModal.addEventListener("click", function () {
    projectModal.classList.remove("show");
});

// Menutup modal ketika area luar diklik
projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {
        projectModal.classList.remove("show");
    }

});

// Menutup modal dengan tombol Escape
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        projectModal.classList.remove("show");
    }

});


// ==================================
// 4. TAHUN FOOTER OTOMATIS
// ==================================

document.getElementById("year").textContent =
    new Date().getFullYear();
