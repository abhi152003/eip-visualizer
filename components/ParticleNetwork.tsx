"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return undefined;
    }

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: NodePoint[] = [];

    const palette = {
      blue: "98, 126, 234",
      cyan: "0, 212, 255",
      purple: "138, 79, 255",
    };

    const createNodes = () => {
      const targetCount = Math.max(32, Math.min(92, Math.floor((width * height) / 18000)));
      nodes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (prefersReducedMotion ? 0.08 : 0.28),
        vy: (Math.random() - 0.5) * (prefersReducedMotion ? 0.08 : 0.28),
        radius: 1.1 + Math.random() * 1.9,
      }));
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      createNodes();
    };

    const drawFrame = () => {
      context.clearRect(0, 0, width, height);

      const lineThreshold = Math.min(180, Math.max(110, width / 9));

      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];

        node.x += node.vx;
        node.y += node.vy;

        if (node.x <= 0 || node.x >= width) {
          node.vx *= -1;
        }

        if (node.y <= 0 || node.y >= height) {
          node.vy *= -1;
        }

        if (pointer.active && !prefersReducedMotion) {
          const deltaX = pointer.x - node.x;
          const deltaY = pointer.y - node.y;
          const distance = Math.hypot(deltaX, deltaY);

          if (distance < 180 && distance > 0) {
            node.vx -= (deltaX / distance) * 0.0024;
            node.vy -= (deltaY / distance) * 0.0024;
          }
        }

        node.vx = Math.max(-0.42, Math.min(0.42, node.vx));
        node.vy = Math.max(-0.42, Math.min(0.42, node.vy));
      }

      for (let outerIndex = 0; outerIndex < nodes.length; outerIndex += 1) {
        const node = nodes[outerIndex];

        for (let innerIndex = outerIndex + 1; innerIndex < nodes.length; innerIndex += 1) {
          const comparison = nodes[innerIndex];
          const deltaX = node.x - comparison.x;
          const deltaY = node.y - comparison.y;
          const distance = Math.hypot(deltaX, deltaY);

          if (distance <= lineThreshold) {
            const opacity = 1 - distance / lineThreshold;
            const lineColor =
              outerIndex % 3 === 0
                ? palette.cyan
                : outerIndex % 3 === 1
                  ? palette.blue
                  : palette.purple;

            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(comparison.x, comparison.y);
            context.strokeStyle = `rgba(${lineColor}, ${opacity * 0.22})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }

        const glowColor =
          outerIndex % 3 === 0 ? palette.cyan : outerIndex % 3 === 1 ? palette.blue : palette.purple;

        context.beginPath();
        context.arc(node.x, node.y, node.radius + 2, 0, Math.PI * 2);
        context.fillStyle = `rgba(${glowColor}, 0.08)`;
        context.fill();

        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, 0.72)`;
        context.fill();
      }

      animationFrame = window.requestAnimationFrame(drawFrame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resizeCanvas();
    animationFrame = window.requestAnimationFrame(drawFrame);

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
