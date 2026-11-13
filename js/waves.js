const canvas = document.getElementById('electric-waves');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width, height, tick = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const waves = [
    { amp: 46, len: 0.006, speed: 0.022, color: 'rgba(0, 242, 254, 0.35)', width: 2.4 },
    { amp: 64, len: 0.004, speed: 0.015, color: 'rgba(79, 172, 254, 0.24)', width: 2.0 },
    { amp: 34, len: 0.009, speed: 0.028, color: 'rgba(56, 189, 248, 0.18)', width: 1.5 },
    { amp: 82, len: 0.003, speed: 0.010, color: 'rgba(30, 64, 175, 0.28)', width: 3.0 }
  ];

  function animateWaves() {
    ctx.clearRect(0, 0, width, height);
    tick += 1;
    waves.forEach((w, idx) => {
      ctx.beginPath();
      ctx.strokeStyle = w.color;
      ctx.lineWidth = w.width;
      ctx.shadowBlur = 16;
      ctx.shadowColor = '#00f2fe';
      for (let x = 0; x < width; x += 6) {
        const y = height * 0.55 +
          Math.sin(x * w.len + tick * w.speed + idx) * w.amp +
          Math.cos(x * 0.002 - tick * 0.01) * 24;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    requestAnimationFrame(animateWaves);
  }
  animateWaves();
}