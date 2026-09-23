import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const bgCanvas = document.createElement('canvas');
    const bgCtx = bgCanvas.getContext('2d');

    let animationFrameId;
    let stars = [];
    const startTime = performance.now();

    class Star {
      constructor(width, height) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 1.3 + 0.3;
        this.baseOpacity = Math.random() * 0.5 + 0.4;
        this.twinkleSpeed = Math.random() * 0.0015 + 0.0005;
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.vx = (Math.random() - 0.5) * 0.04; // very slow drift
        this.vy = (Math.random() - 0.5) * 0.04;
        this.parallaxX = 0;
        this.parallaxY = 0;
        this.opacity = this.baseOpacity;
      }

      update(width, height, elapsed) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          this.parallaxX = (mouseRef.current.x - width / 2) * 0.01 * this.radius;
          this.parallaxY = (mouseRef.current.y - height / 2) * 0.01 * this.radius;
        } else {
          this.parallaxX = 0;
          this.parallaxY = 0;
        }

        this.opacity = this.baseOpacity * (0.6 + 0.4 * Math.sin(elapsed * this.twinkleSpeed + this.twinklePhase));
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x + this.parallaxX, this.y + this.parallaxY, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(this.opacity, 0)})`;
        ctx.fill();
      }
    }

    const initStars = (width, height) => {
      stars = [];
      const density = width < 768 ? 110 : 220;
      for (let i = 0; i < density; i++) {
        stars.push(new Star(width, height));
      }
    };

    // Static layers (deep space gradient, nebula clouds, moon) drawn once per resize onto an offscreen canvas
    const renderStaticBackground = (width, height) => {
      const sky = bgCtx.createRadialGradient(
        width * 0.5, height * 0.35, 0,
        width * 0.5, height * 0.35, Math.max(width, height) * 0.8
      );
      sky.addColorStop(0, '#050b12');
      sky.addColorStop(0.6, '#02060a');
      sky.addColorStop(1, '#000000');
      bgCtx.fillStyle = sky;
      bgCtx.fillRect(0, 0, width, height);

      const nebulaGreen = bgCtx.createRadialGradient(
        width * 0.25, height * 0.65, 0,
        width * 0.25, height * 0.65, width * 0.45
      );
      nebulaGreen.addColorStop(0, 'rgba(0, 102, 94, 0.18)');
      nebulaGreen.addColorStop(1, 'rgba(0, 102, 94, 0)');
      bgCtx.fillStyle = nebulaGreen;
      bgCtx.fillRect(0, 0, width, height);

      const nebulaPurple = bgCtx.createRadialGradient(
        width * 0.75, height * 0.25, 0,
        width * 0.75, height * 0.25, width * 0.4
      );
      nebulaPurple.addColorStop(0, 'rgba(76, 29, 149, 0.14)');
      nebulaPurple.addColorStop(1, 'rgba(76, 29, 149, 0)');
      bgCtx.fillStyle = nebulaPurple;
      bgCtx.fillRect(0, 0, width, height);

      const moonX = width * 0.84;
      const moonY = height * 0.16;
      const moonRadius = Math.min(width, height) * 0.05 + 28;

      const glow = bgCtx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonRadius * 3.2);
      glow.addColorStop(0, 'rgba(220, 230, 235, 0.18)');
      glow.addColorStop(1, 'rgba(220, 230, 235, 0)');
      bgCtx.fillStyle = glow;
      bgCtx.beginPath();
      bgCtx.arc(moonX, moonY, moonRadius * 3.2, 0, Math.PI * 2);
      bgCtx.fill();

      const body = bgCtx.createRadialGradient(
        moonX - moonRadius * 0.3, moonY - moonRadius * 0.3, moonRadius * 0.1,
        moonX, moonY, moonRadius
      );
      body.addColorStop(0, '#f5f3ee');
      body.addColorStop(1, '#c9c7c0');
      bgCtx.fillStyle = body;
      bgCtx.beginPath();
      bgCtx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
      bgCtx.fill();

      bgCtx.fillStyle = 'rgba(160, 158, 150, 0.4)';
      const craters = [
        { dx: -0.35, dy: -0.1, r: 0.18 },
        { dx: 0.15, dy: 0.25, r: 0.12 },
        { dx: 0.3, dy: -0.3, r: 0.09 },
        { dx: -0.1, dy: 0.4, r: 0.07 },
      ];
      craters.forEach((c) => {
        bgCtx.beginPath();
        bgCtx.arc(moonX + c.dx * moonRadius, moonY + c.dy * moonRadius, c.r * moonRadius, 0, Math.PI * 2);
        bgCtx.fill();
      });
    };

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      bgCanvas.width = width;
      bgCanvas.height = height;
      renderStaticBackground(width, height);
      initStars(width, height);
    };

    const animate = () => {
      const elapsed = performance.now() - startTime;

      // drawImage throws on a 0x0 canvas (e.g. page loaded in a hidden/minimised window)
      if (bgCanvas.width && bgCanvas.height) ctx.drawImage(bgCanvas, 0, 0);

      stars.forEach((s) => {
        s.update(canvas.width, canvas.height, elapsed);
        s.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-brand-black pointer-events-none block"
    />
  );
};

export default ParticleBackground;
