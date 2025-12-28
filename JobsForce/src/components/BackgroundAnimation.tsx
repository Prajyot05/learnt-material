import React, { useEffect, useRef } from "react";

interface BackgroundAnimationProps {
  currentStep: number;
}

const BackgroundAnimation: React.FC<BackgroundAnimationProps> = ({
  currentStep,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Different animation styles for each step
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasDimensions();
    window.addEventListener("resize", setCanvasDimensions);

    // Clear previous animations
    let animationId: number;
    const clearAnimation = () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };

    clearAnimation();

    // Animation configurations based on step
    const animations = [
      // Step 0: Upload - Floating particles
      () => {
        const particles: {
          x: number;
          y: number;
          size: number;
          speedX: number;
          speedY: number;
          color: string;
        }[] = [];
        const particleCount = 50;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: document.documentElement.classList.contains("dark")
              ? `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`
              : `rgba(74, 108, 247, ${Math.random() * 0.5 + 0.2})`,
          });
        }

        // Animation loop
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          particles.forEach((particle) => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Bounce off edges
            if (particle.x > canvas.width || particle.x < 0) {
              particle.speedX = -particle.speedX;
            }

            if (particle.y > canvas.height || particle.y < 0) {
              particle.speedY = -particle.speedY;
            }
          });

          animationId = requestAnimationFrame(animate);
        };

        animate();
      },
      () => {
        const particles: {
          x: number;
          y: number;
          size: number;
          speedX: number;
          speedY: number;
          color: string;
        }[] = [];
        const particleCount = 50;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: document.documentElement.classList.contains("dark")
              ? `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`
              : `rgba(74, 108, 247, ${Math.random() * 0.5 + 0.2})`,
          });
        }

        // Animation loop
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          particles.forEach((particle) => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Bounce off edges
            if (particle.x > canvas.width || particle.x < 0) {
              particle.speedX = -particle.speedX;
            }

            if (particle.y > canvas.height || particle.y < 0) {
              particle.speedY = -particle.speedY;
            }
          });

          animationId = requestAnimationFrame(animate);
        };

        animate();
      },
      () => {
        const particles: {
          x: number;
          y: number;
          size: number;
          speedX: number;
          speedY: number;
          color: string;
        }[] = [];
        const particleCount = 50;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: document.documentElement.classList.contains("dark")
              ? `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`
              : `rgba(74, 108, 247, ${Math.random() * 0.5 + 0.2})`,
          });
        }

        // Animation loop
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          particles.forEach((particle) => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Bounce off edges
            if (particle.x > canvas.width || particle.x < 0) {
              particle.speedX = -particle.speedX;
            }

            if (particle.y > canvas.height || particle.y < 0) {
              particle.speedY = -particle.speedY;
            }
          });

          animationId = requestAnimationFrame(animate);
        };

        animate();
      },
      () => {
        const particles: {
          x: number;
          y: number;
          size: number;
          speedX: number;
          speedY: number;
          color: string;
        }[] = [];
        const particleCount = 50;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: document.documentElement.classList.contains("dark")
              ? `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`
              : `rgba(74, 108, 247, ${Math.random() * 0.5 + 0.2})`,
          });
        }

        // Animation loop
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          particles.forEach((particle) => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Bounce off edges
            if (particle.x > canvas.width || particle.x < 0) {
              particle.speedX = -particle.speedX;
            }

            if (particle.y > canvas.height || particle.y < 0) {
              particle.speedY = -particle.speedY;
            }
          });

          animationId = requestAnimationFrame(animate);
        };

        animate();
      },
      () => {
        const particles: {
          x: number;
          y: number;
          size: number;
          speedX: number;
          speedY: number;
          color: string;
        }[] = [];
        const particleCount = 50;

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: document.documentElement.classList.contains("dark")
              ? `rgba(59, 130, 246, ${Math.random() * 0.5 + 0.2})`
              : `rgba(74, 108, 247, ${Math.random() * 0.5 + 0.2})`,
          });
        }

        // Animation loop
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          particles.forEach((particle) => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Bounce off edges
            if (particle.x > canvas.width || particle.x < 0) {
              particle.speedX = -particle.speedX;
            }

            if (particle.y > canvas.height || particle.y < 0) {
              particle.speedY = -particle.speedY;
            }
          });

          animationId = requestAnimationFrame(animate);
        };

        animate();
      },

      // Step 1: Analyzing - Scanning lines
      // () => {
      //   let y = 0;
      //   let direction = 1;

      //   const animate = () => {
      //     ctx.clearRect(0, 0, canvas.width, canvas.height);

      //     // Draw scanning line
      //     const isDark = document.documentElement.classList.contains("dark");
      //     const gradient = ctx.createLinearGradient(0, y - 50, 0, y + 50);

      //     if (isDark) {
      //       gradient.addColorStop(0, "rgba(30, 64, 175, 0)");
      //       gradient.addColorStop(0.5, "rgba(59, 130, 246, 0.3)");
      //       gradient.addColorStop(1, "rgba(30, 64, 175, 0)");
      //     } else {
      //       gradient.addColorStop(0, "rgba(59, 130, 246, 0)");
      //       gradient.addColorStop(0.5, "rgba(74, 108, 247, 0.2)");
      //       gradient.addColorStop(1, "rgba(59, 130, 246, 0)");
      //     }

      //     ctx.fillStyle = gradient;
      //     ctx.fillRect(0, y - 50, canvas.width, 100);

      //     // Draw data points
      //     for (let i = 0; i < 20; i++) {
      //       const x = Math.random() * canvas.width;
      //       const pointY = y + (Math.random() - 0.5) * 40;

      //       ctx.beginPath();
      //       ctx.arc(x, pointY, Math.random() * 3 + 1, 0, Math.PI * 2);
      //       ctx.fillStyle = isDark
      //         ? "rgba(96, 165, 250, 0.8)"
      //         : "rgba(74, 108, 247, 0.8)";
      //       ctx.fill();
      //     }

      //     // Move scanning line
      //     y += direction * 2;
      //     if (y > canvas.height || y < 0) {
      //       direction = -direction;
      //     }

      //     animationId = requestAnimationFrame(animate);
      //   };

      //   animate();
      // },

      // Step 2: Calculating Score - Circular progress
      // () => {
      //   let progress = 0;
      //   const centerX = canvas.width / 2;
      //   const centerY = canvas.height / 2;
      //   const radius = Math.min(canvas.width, canvas.height) * 0.3;

      //   const animate = () => {
      //     ctx.clearRect(0, 0, canvas.width, canvas.height);

      //     const isDark = document.documentElement.classList.contains("dark");

      //     // Draw background circle
      //     ctx.beginPath();
      //     ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      //     ctx.strokeStyle = isDark
      //       ? "rgba(30, 41, 59, 0.5)"
      //       : "rgba(226, 232, 240, 0.5)";
      //     ctx.lineWidth = 15;
      //     ctx.stroke();

      //     // Draw progress arc
      //     ctx.beginPath();
      //     ctx.arc(
      //       centerX,
      //       centerY,
      //       radius,
      //       -Math.PI / 2,
      //       -Math.PI / 2 + progress * Math.PI * 2
      //     );
      //     ctx.strokeStyle = isDark
      //       ? "rgba(59, 130, 246, 0.8)"
      //       : "rgba(74, 108, 247, 0.8)";
      //     ctx.lineWidth = 15;
      //     ctx.stroke();

      //     // Draw percentage text
      //     ctx.font = "bold 48px Inter, sans-serif";
      //     ctx.fillStyle = isDark
      //       ? "rgba(255, 255, 255, 0.9)"
      //       : "rgba(15, 23, 42, 0.9)";
      //     ctx.textAlign = "center";
      //     ctx.textBaseline = "middle";
      //     ctx.fillText(`${Math.round(progress * 100)}%`, centerX, centerY);

      //     // Update progress
      //     progress += 0.005;
      //     if (progress > 1) {
      //       progress = 0;
      //     }

      //     animationId = requestAnimationFrame(animate);
      //   };

      //   animate();
      // },

      // Step 3: Searching Jobs - Network connections
      // () => {
      //   const nodes: {
      //     x: number;
      //     y: number;
      //     size: number;
      //     speedX: number;
      //     speedY: number;
      //   }[] = [];
      //   const nodeCount = 20;

      //   // Initialize nodes
      //   for (let i = 0; i < nodeCount; i++) {
      //     nodes.push({
      //       x: Math.random() * canvas.width,
      //       y: Math.random() * canvas.height,
      //       size: Math.random() * 4 + 2,
      //       speedX: (Math.random() - 0.5) * 1,
      //       speedY: (Math.random() - 0.5) * 1,
      //     });
      //   }

      //   const animate = () => {
      //     ctx.clearRect(0, 0, canvas.width, canvas.height);

      //     const isDark = document.documentElement.classList.contains("dark");

      //     // Draw connections between nodes
      //     for (let i = 0; i < nodes.length; i++) {
      //       for (let j = i + 1; j < nodes.length; j++) {
      //         const dx = nodes[i].x - nodes[j].x;
      //         const dy = nodes[i].y - nodes[j].y;
      //         const distance = Math.sqrt(dx * dx + dy * dy);

      //         if (distance < 200) {
      //           ctx.beginPath();
      //           ctx.moveTo(nodes[i].x, nodes[i].y);
      //           ctx.lineTo(nodes[j].x, nodes[j].y);
      //           const opacity = 1 - distance / 200;
      //           ctx.strokeStyle = isDark
      //             ? `rgba(59, 130, 246, ${opacity * 0.5})`
      //             : `rgba(74, 108, 247, ${opacity * 0.3})`;
      //           ctx.lineWidth = 1;
      //           ctx.stroke();
      //         }
      //       }
      //     }

      //     // Draw nodes
      //     nodes.forEach((node) => {
      //       ctx.beginPath();
      //       ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
      //       ctx.fillStyle = isDark
      //         ? "rgba(59, 130, 246, 0.8)"
      //         : "rgba(74, 108, 247, 0.8)";
      //       ctx.fill();

      //       // Move nodes
      //       node.x += node.speedX;
      //       node.y += node.speedY;

      //       // Bounce off edges
      //       if (node.x > canvas.width || node.x < 0) {
      //         node.speedX = -node.speedX;
      //       }

      //       if (node.y > canvas.height || node.y < 0) {
      //         node.speedY = -node.speedY;
      //       }
      //     });

      //     animationId = requestAnimationFrame(animate);
      //   };

      //   animate();
      // },

      // Step 4: Recommendations - Floating cards
      // () => {
      //   const cards: {
      //     x: number;
      //     y: number;
      //     width: number;
      //     height: number;
      //     rotation: number;
      //     speed: number;
      //   }[] = [];
      //   const cardCount = 10;

      //   // Initialize cards
      //   for (let i = 0; i < cardCount; i++) {
      //     cards.push({
      //       x: Math.random() * canvas.width,
      //       y: Math.random() * canvas.height,
      //       width: Math.random() * 100 + 100,
      //       height: Math.random() * 50 + 70,
      //       rotation: Math.random() * Math.PI * 0.2 - Math.PI * 0.1,
      //       speed: Math.random() * 0.5 + 0.2,
      //     });
      //   }

      //   const animate = () => {
      //     ctx.clearRect(0, 0, canvas.width, canvas.height);

      //     const isDark = document.documentElement.classList.contains("dark");

      //     // Draw cards
      //     cards.forEach((card) => {
      //       ctx.save();
      //       ctx.translate(card.x, card.y);
      //       ctx.rotate(card.rotation);

      //       // Card background
      //       ctx.fillStyle = isDark
      //         ? "rgba(30, 41, 59, 0.7)"
      //         : "rgba(241, 245, 249, 0.7)";
      //       ctx.shadowColor = isDark
      //         ? "rgba(0, 0, 0, 0.3)"
      //         : "rgba(0, 0, 0, 0.1)";
      //       ctx.shadowBlur = 10;
      //       ctx.shadowOffsetX = 5;
      //       ctx.shadowOffsetY = 5;
      //       ctx.fillRect(
      //         -card.width / 2,
      //         -card.height / 2,
      //         card.width,
      //         card.height
      //       );

      //       // Card header
      //       ctx.fillStyle = isDark
      //         ? "rgba(59, 130, 246, 0.8)"
      //         : "rgba(74, 108, 247, 0.8)";
      //       ctx.fillRect(-card.width / 2, -card.height / 2, card.width, 20);

      //       // Card content lines
      //       ctx.fillStyle = isDark
      //         ? "rgba(148, 163, 184, 0.5)"
      //         : "rgba(148, 163, 184, 0.5)";
      //       ctx.fillRect(
      //         -card.width / 2 + 10,
      //         -card.height / 2 + 30,
      //         card.width - 20,
      //         5
      //       );
      //       ctx.fillRect(
      //         -card.width / 2 + 10,
      //         -card.height / 2 + 45,
      //         card.width - 20,
      //         5
      //       );
      //       ctx.fillRect(
      //         -card.width / 2 + 10,
      //         -card.height / 2 + 60,
      //         card.width * 0.6,
      //         5
      //       );

      //       ctx.restore();

      //       // Move cards
      //       card.y += card.speed;

      //       // Reset position when off screen
      //       if (card.y - card.height / 2 > canvas.height) {
      //         card.y = -card.height / 2;
      //         card.x = Math.random() * canvas.width;
      //       }
      //     });

      //     animationId = requestAnimationFrame(animate);
      //   };

      //   animate();
      // },
    ];

    // Start the animation for the current step
    if (animations[currentStep]) {
      animations[currentStep]();
    }

    return () => {
      clearAnimation();
      window.removeEventListener("resize", setCanvasDimensions);
    };
  }, [currentStep]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default BackgroundAnimation;
