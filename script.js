// ==============================
// Loading Screen
// ==============================
window.onload = () => {
  setTimeout(() => {
    loading.style.display = "none";
  }, 1500);
};

// ==============================
// Pesan Ulang Tahun
// ==============================
const msg = `Selamat ulang tahun ke-20 Rifta Julita ❤️
Terima kasih sudah bersamaku sejak 1 Maret 2023.
Semoga selalu sehat dan bahagia.
I Love You.`;

// ==============================
// Efek Mengetik + Musik
// ==============================
startBtn.onclick = () => {
  let i = 0;

  typing.textContent = "";

  music.play().catch(() => {});

  const typingEffect = setInterval(() => {
    if (i < msg.length) {
      typing.textContent += msg[i];
      i++;
    } else {
      clearInterval(typingEffect);
    }
  }, 30);
};

// ==============================
// Hitung Lama Hubungan
// ==============================
const startDate = new Date("2023-03-01");
const today = new Date();

const days = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));

counter.textContent = `${days} Hari ❤️`;

// ==============================
// Tombol Musik
// ==============================
musicBtn.onclick = () => {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
};
