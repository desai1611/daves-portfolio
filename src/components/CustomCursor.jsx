import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const trailRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Detect mobile / touch devices
    const checkDevice = () => {
      const mobile = 
        window.matchMedia("(max-width: 768px)").matches || 
        ('ontouchstart' in window) || 
        (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseEnter = () => {
      setHidden(false);
    };

    // Listeners for links and interactive elements hover
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, input, textarea, [role="button"], .interactive-hover');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setHovered(true));
        el.addEventListener('mouseleave', () => setHovered(false));
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Initial attachment of hover handlers
    addHoverListeners();

    // Re-attach hover observers in case of dynamic DOM renders
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [isMobile]);

  // Interpolation (lerp) loop for the outer trail ring
  useEffect(() => {
    if (isMobile || hidden) return;

    let animationFrameId;
    
    const updateTrail = () => {
      const ease = 0.15; // smooth factor
      const nextX = trailRef.current.x + (position.x - trailRef.current.x) * ease;
      const nextY = trailRef.current.y + (position.y - trailRef.current.y) * ease;
      
      trailRef.current = { x: nextX, y: nextY };
      setTrail({ x: nextX, y: nextY });
      
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [position, hidden, isMobile]);

  if (isMobile || hidden) return null;

  return (
    <>
      {/* Inner solid green dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-brand-green rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${hovered ? 0.5 : 1})`,
        }}
      />
      
      {/* Outer trailing green ring */}
      <div
        className="fixed top-0 left-0 rounded-full border border-brand-green pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          width: hovered ? '52px' : '32px',
          height: hovered ? '52px' : '32px',
          transform: 'translate(-50%, -50%)',
          backgroundColor: hovered ? 'rgba(0, 102, 94, 0.15)' : 'transparent',
          boxShadow: hovered ? '0 0 15px rgba(0, 102, 94, 0.5)' : 'none',
        }}
      />
    </>
  );
};

export default CustomCursor;
