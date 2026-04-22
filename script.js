// WA AUTO
function orderWA(paket) {
  const nomor = "6287892525756";
  const text = `Halo kak, saya mau pesan paket ${paket}`;
  window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(text)}`);
}

// TYPING EFFECT
const text = "Ucapan Digital Estetik untuk Orang Tersayang 💖";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 40);
  }
}

typing();

// ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll("section, .card").forEach(el => {
  observer.observe(el);
});