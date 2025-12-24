// Inisialisasi ketika halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM Content Loaded - Script berjalan");

  // Elemen-elemen utama
  const loveBtn = document.getElementById("loveBtn");
  const footerLoveBtn = document.getElementById("footerLoveBtn");
  const loveModal = document.getElementById("loveModal");
  const closeModal = document.getElementById("closeModal");
  const playBtn = document.getElementById("playBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const volumeUpBtn = document.getElementById("volumeUpBtn");
  const volumeDownBtn = document.getElementById("volumeDownBtn");
  const romanticMusic = document.getElementById("romanticMusic");
  const volumeLevel = document.getElementById("volumeLevel");
  const galleryGrid = document.getElementById("galleryGrid");
  const carouselIndicators = document.getElementById("carouselIndicators");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // Array foto-foto kenangan (ganti dengan foto Anda sendiri)
  const photos = [
    {
      src: "img/photo1.jpeg",
      caption: "Fisrt time ke Botani",
    },
    {
      src: "img/photo2.jpeg",
      caption: "Hari hari di Detos",
    },
    {
      src: "img/photo3.jpeg",
      caption: "Hypermart Detos",
    },
    {
      src: "img/photo4.jpeg",
      caption: "Detos egennnnnn",
    },
    {
      src: "img/photo5.jpeg",
      caption: "ini kita di IPB xixi",
    },
  ];

  // Variabel untuk galeri
  let currentPhotoIndex = 0;
  const totalPhotos = photos.length;

  // Fungsi untuk membuat galeri foto
  function createGallery() {
    console.log("Creating gallery...");

    if (!galleryGrid || !carouselIndicators) {
      console.error("Gallery elements not found!");
      return;
    }

    galleryGrid.innerHTML = "";
    carouselIndicators.innerHTML = "";

    photos.forEach((photo, index) => {
      console.log(`Adding photo ${index + 1}:`, photo.src);

      // Buat gallery item
      const galleryItem = document.createElement("div");
      galleryItem.className = "gallery-item";

      // Tambahkan gambar
      const img = document.createElement("img");
      img.src = photo.src;
      img.className = "gallery-photo";
      img.alt = `Kenangan ${index + 1}`;
      img.loading = "lazy";

      // Handle error gambar
      img.onerror = function () {
        console.error(`Failed to load image: ${photo.src}`);
        this.src =
          "https://via.placeholder.com/400x300/FFC0CB/FFFFFF?text=Foto+Kenangan";
        this.alt = "Foto tidak dapat dimuat";
      };

      const caption = document.createElement("p");
      caption.className = "photo-caption";
      caption.textContent = photo.caption;

      galleryItem.appendChild(img);
      galleryItem.appendChild(caption);
      galleryGrid.appendChild(galleryItem);

      // Buat indikator carousel
      const indicator = document.createElement("div");
      indicator.className = "carousel-indicator";
      if (index === 0) {
        indicator.classList.add("active");
      }

      indicator.addEventListener("click", () => {
        console.log("Indicator clicked, going to photo:", index);
        goToPhoto(index);
      });

      carouselIndicators.appendChild(indicator);
    });

    console.log("Gallery created successfully");
    updateGalleryDisplay();
  }

  // Fungsi untuk update tampilan galeri berdasarkan ukuran layar
  function updateGalleryDisplay() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const indicators = document.querySelectorAll(".carousel-indicator");

    if (galleryItems.length === 0) return;

    // Desktop: tampilkan semua, Mobile: carousel
    if (window.innerWidth > 768) {
      galleryItems.forEach((item) => {
        item.style.display = "block";
      });
      // Animasi fade-in untuk desktop
      galleryItems.forEach((item, index) => {
        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }, index * 200);
      });
    } else {
      // Carousel untuk mobile
      galleryItems.forEach((item) => {
        item.style.display = "none";
        item.style.opacity = "0";
      });
      indicators.forEach((indicator) => {
        indicator.classList.remove("active");
      });

      if (galleryItems[currentPhotoIndex]) {
        galleryItems[currentPhotoIndex].style.display = "block";
        setTimeout(() => {
          galleryItems[currentPhotoIndex].style.opacity = "1";
        }, 50);
      }

      if (indicators[currentPhotoIndex]) {
        indicators[currentPhotoIndex].classList.add("active");
      }
    }
  }

  // Fungsi untuk pergi ke foto tertentu
  function goToPhoto(index) {
    if (index < 0) index = totalPhotos - 1;
    if (index >= totalPhotos) index = 0;

    currentPhotoIndex = index;
    updateGalleryDisplay();
  }

  // Fungsi navigasi carousel
  function prevPhoto() {
    goToPhoto(currentPhotoIndex - 1);
  }

  function nextPhoto() {
    goToPhoto(currentPhotoIndex + 1);
  }

  // Fungsi untuk scroll animasi pada paragraf surat
  function animateLetterParagraphs() {
    const letterParagraphs = document.querySelectorAll(".letter-paragraph");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
          }
        });
      },
      { threshold: 0.3 }
    );

    letterParagraphs.forEach((paragraph) => {
      observer.observe(paragraph);
    });
  }

  // Fungsi untuk modal
  function showModal() {
    loveModal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function hideModal() {
    loveModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  // Fungsi untuk kontrol musik
  function updateVolumeDisplay() {
    volumeLevel.textContent = `${Math.round(romanticMusic.volume * 100)}%`;
  }

  // Event Listeners
  loveBtn.addEventListener("click", showModal);
  footerLoveBtn.addEventListener("click", showModal);
  closeModal.addEventListener("click", hideModal);

  // Tutup modal ketika klik di luar konten
  loveModal.addEventListener("click", (e) => {
    if (e.target === loveModal) {
      hideModal();
    }
  });

  // Kontrol musik
  playBtn.addEventListener("click", () => {
    romanticMusic.play().catch((e) => console.log("Autoplay prevented:", e));
  });

  pauseBtn.addEventListener("click", () => {
    romanticMusic.pause();
  });

  volumeUpBtn.addEventListener("click", () => {
    if (romanticMusic.volume < 1) {
      romanticMusic.volume = Math.min(1, romanticMusic.volume + 0.1);
      updateVolumeDisplay();
    }
  });

  volumeDownBtn.addEventListener("click", () => {
    if (romanticMusic.volume > 0) {
      romanticMusic.volume = Math.max(0, romanticMusic.volume - 0.1);
      updateVolumeDisplay();
    }
  });

  // Event listener untuk navigasi carousel
  prevBtn.addEventListener("click", prevPhoto);
  nextBtn.addEventListener("click", nextPhoto);

  // Event listener untuk resize window
  window.addEventListener("resize", updateGalleryDisplay);

  // Inisialisasi
  createGallery();
  animateLetterParagraphs();
  updateVolumeDisplay();

  // Set volume awal
  romanticMusic.volume = 0.5;
  updateVolumeDisplay();

  // Pesan console untuk debugging
  console.log(
    "%c❤️ LOVE WEBSITE AKTIF ❤️",
    "color: #d46a8c; font-size: 16px; font-weight: bold;"
  );
  console.log("Total photos:", totalPhotos);
  console.log("Current index:", currentPhotoIndex);
});
