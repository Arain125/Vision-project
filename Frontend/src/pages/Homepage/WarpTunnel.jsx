import React, { useEffect, useRef } from "react";

function WarpTunnel() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const centerX = width / 2;
    const centerY = height / 2;

    const stars = Array.from({ length: 500 }).map(() => ({
      angle: Math.random() * Math.PI * 2,
      radius: Math.random() * width / 2,
      z: Math.random() * width / 2,
      speed: 1 + Math.random() * 3,
      color: `hsl(${Math.random() * 360}, 100%, 80%)`,
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let star of stars) {
        star.z -= star.speed;
        if (star.z <= 0) {
          star.z = width / 2;
          star.radius = Math.random() * width / 2;
          star.angle = Math.random() * Math.PI * 2;
          star.speed = 1 + Math.random() * 3;
          star.color = `hsl(${Math.random() * 360}, 100%, 80%)`;
        }

        // Convert polar coordinates to 2D screen coordinates
        const sx =
          centerX + (Math.cos(star.angle) * star.radius) / (star.z / (width / 2));
        const sy =
          centerY + (Math.sin(star.angle) * star.radius) / (star.z / (height / 2));
        const size = (1 - star.z / (width / 2)) * 3 + 1;

        ctx.shadowBlur = 12;
        ctx.shadowColor = star.color;
        ctx.fillStyle = star.color;

        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();

        // Slowly rotate stars for swirl effect
        star.angle += 0.001 * star.speed;
      }

      requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        background: "transparent",
      }}
    />
  );
}

export default WarpTunnel;
