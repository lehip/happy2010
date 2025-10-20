document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("effectCanvas");
    const ctx = canvas.getContext("2d");
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
  
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  
    const heartsAndFlowers = [];
  
    // Hàm tạo hiệu ứng hoa và tim
    function createSymbol() {
      const isHeart = Math.random() > 0.5;
      heartsAndFlowers.push({
        x: Math.random() * canvas.width,
        y: -20,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 2 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        emoji: isHeart ? "💖" : "🌸"
      });
    }
  
    function drawSymbols() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      heartsAndFlowers.forEach((symbol) => {
        ctx.globalAlpha = symbol.opacity;
        ctx.font = `${symbol.size}px Arial`;
        ctx.fillText(symbol.emoji, symbol.x, symbol.y);
        symbol.y += symbol.speed;
        if (symbol.y > canvas.height) symbol.y = -20;
      });
    }
  
    function animate() {
      drawSymbols();
      requestAnimationFrame(animate);
    }
  
    setInterval(createSymbol, 200);
    animate();
  
    // Nút phát nhạc
    musicBtn.addEventListener("click", () => {
      if (music.paused) {
        music.play();
        musicBtn.textContent = "Tạm dừng 🎶";
      } else {
        music.pause();
        musicBtn.textContent = "Phát nhạc 🎵";
      }
    });
  
    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  });

  // Hiệu ứng chữ xuất hiện từng ký tự
const title = document.getElementById("title");
const text = title.textContent;
title.textContent = "";

text.split("").forEach((char, i) => {
  const span = document.createElement("span");
  span.textContent = char;
  span.classList.add("letter");
  span.style.animationDelay = `${i * 0.05}s`;
  title.appendChild(span);
});
