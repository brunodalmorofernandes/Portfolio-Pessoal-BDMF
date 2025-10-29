import React, { useEffect, useRef } from "react";
import "../styles/Background.css";

const Background: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const points: { x: number; y: number; baseX: number; baseY: number }[] = [];
    const spacing = 24;
    const repelRadius = 100;
    const intensity = 10;

    for (let x = 0; x < width; x += spacing) {
      for (let y = 0; y < height; y += spacing) {
        points.push({ x, y, baseX: x, baseY: y });
      }
    }

    let mouse = { x: 0, y: 0 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    
    window.addEventListener("touchmove", (e) => {
      if (e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let p of points) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < repelRadius) {
          const angle = Math.atan2(dy, dx);
          const force = (repelRadius - dist) / repelRadius;
          p.x = p.baseX + Math.cos(angle) * force * intensity;
          p.y = p.baseY + Math.sin(angle) * force * intensity;
        } else {
          p.x += (p.baseX - p.x) * 0.1;
          p.y += (p.baseY - p.y) * 0.1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 3);
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--point-color").trim();
        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }, []);

  return <canvas ref={canvasRef} className="background-canvas" />;
};

export default Background;
