"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FileUp, FileText, Search } from "lucide-react";

// File Upload Step with Drop Animation
export const FileUpload: React.FC = () => {
  const dropAreaRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);

  useEffect(() => {
    if (!dropAreaRef.current) return;

    // Pulsing animation for the upload icon
    gsap.to(dropAreaRef.current.querySelector(".upload-icon"), {
      scale: 1.1,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Handle drag events
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = () => {
      setIsDragging(false);
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      setIsUploaded(true);

      // Animation for successful upload
      const tl = gsap.timeline();
      tl.to(dropAreaRef.current, {
        borderColor: "#22c55e",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        duration: 0.3,
      })
        .to(dropAreaRef.current.querySelector(".upload-icon"), {
          rotation: 360,
          scale: 1.2,
          color: "#22c55e",
          duration: 0.5,
        })
        .to(dropAreaRef.current.querySelector(".upload-text"), {
          opacity: 0,
          y: -20,
          duration: 0.3,
        })
        .to(dropAreaRef.current.querySelector(".success-text"), {
          opacity: 1,
          y: 0,
          duration: 0.3,
        });
    };

    const element = dropAreaRef.current;
    element.addEventListener("dragover", handleDragOver);
    element.addEventListener("dragleave", handleDragLeave);
    element.addEventListener("drop", handleDrop);

    return () => {
      element.removeEventListener("dragover", handleDragOver);
      element.removeEventListener("dragleave", handleDragLeave);
      element.removeEventListener("drop", handleDrop);
    };
  }, []);

  return (
    <div
      ref={dropAreaRef}
      className={`
        mt-8 border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300
        ${
          isDragging
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : isUploaded
            ? "border-green-500 bg-green-50 dark:bg-green-900/20"
            : "border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500"
        }
      `}
    >
      <div className="upload-icon text-gray-400 dark:text-gray-500 mb-6 inline-block transition-all duration-300">
        <FileUp size={64} className="mx-auto" />
      </div>

      <p className="upload-text text-gray-600 dark:text-gray-400 transition-all duration-300">
        Drag & drop your resume here or{" "}
        <span className="text-blue-600 dark:text-blue-400 font-semibold">
          browse files
        </span>
      </p>

      <p className="success-text text-green-600 dark:text-green-400 font-semibold opacity-0 absolute left-1/2 transform -translate-x-1/2">
        Resume uploaded successfully!
      </p>

      <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
        Supported formats: PDF, DOCX, TXT (Max 5MB)
      </div>

      {/* Floating document icons animation */}
      <div className="relative h-20 mt-8 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-0"
            style={{
              left: `${20 + i * 15}%`,
              animation: `float-up 3s ease-in-out ${i * 0.5}s infinite`,
            }}
          >
            <FileText size={24} className="text-blue-500 dark:text-blue-400" />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes float-up {
          0%,
          100% {
            transform: translateY(50px);
            opacity: 0;
          }
          50% {
            transform: translateY(0);
            opacity: 0.8;
          }
          80% {
            opacity: 0.2;
          }
        }
      `}</style>
    </div>
  );
};

// Analyzing Step with Scanning Animation
export const AnalyzingStep: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({ repeat: -1 });

    // Scanning line animation
    tl.fromTo(
      ".scanning-line",
      {
        y: 0,
        opacity: 0.8,
      },
      {
        y: "100%",
        opacity: 0.2,
        duration: 2,
        ease: "power1.inOut",
      }
    );

    // Keywords highlighting animation
    gsap.utils.toArray<HTMLElement>(".keyword").forEach((keyword, i) => {
      gsap.to(keyword, {
        backgroundColor: "rgba(74, 108, 247, 0.2)",
        color: "#4a6cf7",
        delay: 0.5 + i * 0.3,
        duration: 0.3,
        repeat: -1,
        repeatDelay: 3,
        yoyo: true,
      });
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="mt-8 relative">
      <div className="resume-preview bg-white dark:bg-gray-700 rounded-lg shadow-lg p-6 relative overflow-hidden">
        <div className="scanning-line absolute top-0 left-0 w-full h-1 bg-blue-500 dark:bg-blue-400 opacity-80"></div>

        <div className="resume-header border-b border-gray-200 dark:border-gray-600 pb-4 mb-4">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
            John Developer
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Senior Frontend Engineer
          </p>
        </div>

        <div className="resume-section mb-4">
          <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            <span className="keyword px-2 py-1 rounded bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
              React
            </span>
            <span className="keyword px-2 py-1 rounded bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
              TypeScript
            </span>
            <span className="keyword px-2 py-1 rounded bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
              JavaScript
            </span>
            <span className="keyword px-2 py-1 rounded bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
              CSS
            </span>
            <span className="keyword px-2 py-1 rounded bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300">
              HTML
            </span>
          </div>
        </div>

        <div className="resume-section">
          <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Experience
          </h4>
          <div className="mb-3">
            <div className="flex justify-between">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                TechCorp Inc.
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                2020 - Present
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Senior Frontend Developer
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Led development of <span className="keyword">React</span>{" "}
              applications with <span className="keyword">TypeScript</span> and
              modern frontend tools.
            </p>
          </div>
        </div>

        {/* Analysis indicators */}
        <div className="analysis-indicators absolute top-4 right-4 flex flex-col gap-2">
          <div className="indicator flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Structure</span>
          </div>
          <div className="indicator flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span>Keywords</span>
          </div>
          <div className="indicator flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400">
            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
            <span>Experience</span>
          </div>
        </div>
      </div>

      <div className="analysis-stats grid grid-cols-3 gap-4 mt-6">
        <div className="stat bg-white dark:bg-gray-700 rounded-lg p-4 shadow-md text-center">
          <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
            12
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Keywords Found
          </div>
        </div>
        <div className="stat bg-white dark:bg-gray-700 rounded-lg p-4 shadow-md text-center">
          <div className="text-xl font-bold text-green-600 dark:text-green-400">
            95%
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Structure Score
          </div>
        </div>
        <div className="stat bg-white dark:bg-gray-700 rounded-lg p-4 shadow-md text-center">
          <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
            5 yrs
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Experience
          </div>
        </div>
      </div>
    </div>
  );
};

// Scoring Step with Counter Animation
export const ScoringStep: React.FC = () => {
  const [score, setScore] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Score counter animation
    gsap.to(
      { value: 0 },
      {
        value: 85,
        duration: 2,
        ease: "power2.out",
        onUpdate: function () {
          setScore(Math.round(this.targets()[0].value));
        },
      }
    );

    // Radar chart animation
    gsap.utils.toArray<HTMLElement>(".radar-point").forEach((point, i) => {
      gsap.fromTo(
        point,
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          delay: 0.2 * i,
          ease: "back.out(1.7)",
        }
      );
    });

    // Category bars animation
    gsap.utils.toArray<HTMLElement>(".category-bar-fill").forEach((bar, i) => {
      const width = bar.getAttribute("data-width") || "0%";
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: width,
          duration: 1,
          delay: 0.3 * i,
          ease: "power2.out",
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className="mt-8">
      <div className="score-display flex flex-col md:flex-row gap-8">
        <div className="score-card bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 text-center flex-1">
          <div className="relative inline-block">
            <svg className="w-48 h-48" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="8"
                className="dark:stroke-gray-600"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeDasharray={`${score * 2.83} 283`}
                strokeDashoffset="0"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <defs>
                <linearGradient
                  id="scoreGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#4a6cf7" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <div className="text-5xl font-bold text-gray-800 dark:text-white">
                {score}
              </div>
              <div className="text-gray-500 dark:text-gray-400">
                Resume Score
              </div>
            </div>
          </div>

          <div className="mt-6 text-left">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Score Breakdown
            </h3>

            <div className="category-score mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Skills Match
                </span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  92%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="category-bar-fill bg-blue-600 dark:bg-blue-500 h-2 rounded-full"
                  data-width="92%"
                ></div>
              </div>
            </div>

            <div className="category-score mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Experience
                </span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  85%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="category-bar-fill bg-purple-600 dark:bg-purple-500 h-2 rounded-full"
                  data-width="85%"
                ></div>
              </div>
            </div>

            <div className="category-score mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Education
                </span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  78%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="category-bar-fill bg-green-600 dark:bg-green-500 h-2 rounded-full"
                  data-width="78%"
                ></div>
              </div>
            </div>

            <div className="category-score">
              <div className="flex justify-between mb-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Format & Structure
                </span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  95%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <div
                  className="category-bar-fill bg-yellow-600 dark:bg-yellow-500 h-2 rounded-full"
                  data-width="95%"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="radar-chart bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 flex-1">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            Skills Radar
          </h3>

          <div className="relative h-64 w-full">
            {/* Radar background */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
            >
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
              <circle
                cx="100"
                cy="100"
                r="60"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
              <circle
                cx="100"
                cy="100"
                r="40"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
              <circle
                cx="100"
                cy="100"
                r="20"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />

              <line
                x1="100"
                y1="20"
                x2="100"
                y2="180"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
              <line
                x1="20"
                y1="100"
                x2="180"
                y2="100"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
              <line
                x1="34"
                y1="34"
                x2="166"
                y2="166"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
              <line
                x1="34"
                y1="166"
                x2="166"
                y2="34"
                stroke="#e0e0e0"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
            </svg>

            {/* Radar data points */}
            <div className="radar-point absolute top-[20%] left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full"></div>
            <div className="radar-point absolute top-1/2 left-[80%] transform -translate-y-1/2 w-4 h-4 bg-purple-500 rounded-full"></div>
            <div className="radar-point absolute top-[70%] left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full"></div>
            <div className="radar-point absolute top-1/2 left-[30%] transform -translate-y-1/2 w-4 h-4 bg-yellow-500 rounded-full"></div>
            <div className="radar-point absolute top-[35%] left-[35%] transform w-4 h-4 bg-red-500 rounded-full"></div>

            {/* Radar labels */}
            <div className="absolute top-[10%] left-1/2 transform -translate-x-1/2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Frontend
            </div>
            <div className="absolute top-1/2 left-[90%] transform -translate-y-1/2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Backend
            </div>
            <div className="absolute top-[80%] left-1/2 transform -translate-x-1/2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Design
            </div>
            <div className="absolute top-1/2 left-[10%] transform -translate-y-1/2 text-sm font-medium text-gray-700 dark:text-gray-300">
              DevOps
            </div>
            <div className="absolute top-[25%] left-[25%] transform text-sm font-medium text-gray-700 dark:text-gray-300">
              Mobile
            </div>
          </div>

          <div className="mt-6">
            <p className="text-gray-600 dark:text-gray-400">
              Your resume shows strong frontend skills with React and
              TypeScript. Consider adding more backend experience to balance
              your profile.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Searching Step with Job Cards Animation
export const SearchingStep: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Search pulse animation
    gsap.to(".search-pulse", {
      scale: 1.5,
      opacity: 0,
      duration: 1.5,
      repeat: -1,
      ease: "power1.out",
    });

    // Job cards animation
    gsap.utils.toArray<HTMLElement>(".job-card").forEach((card, i) => {
      gsap.fromTo(
        card,
        {
          x: -50,
          y: 20,
          opacity: 0,
          rotation: -5,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 0.6,
          delay: 0.2 * i,
          ease: "back.out(1.2)",
        }
      );
    });

    // Keywords highlighting
    gsap.utils.toArray<HTMLElement>(".job-keyword").forEach((keyword, i) => {
      gsap.fromTo(
        keyword,
        { backgroundColor: "rgba(74, 108, 247, 0)" },
        {
          backgroundColor: "rgba(74, 108, 247, 0.1)",
          color: "#4a6cf7",
          duration: 0.3,
          delay: 1 + i * 0.1,
          ease: "power1.inOut",
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className="mt-8">
      <div className="search-visualization relative bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 mb-8">
        <div className="search-animation flex items-center justify-center h-24 mb-6">
          <div className="relative">
            <Search size={48} className="text-blue-600 dark:text-blue-400" />
            <div className="search-pulse absolute inset-0 rounded-full bg-blue-500/20 dark:bg-blue-400/20"></div>
          </div>
        </div>

        <div className="search-progress">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600 dark:text-gray-400">
              Searching job databases...
            </span>
            <span className="font-medium text-gray-700 dark:text-gray-300">
              78%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mb-6">
            <div
              className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full"
              style={{ width: "78%" }}
            ></div>
          </div>
        </div>

        <div className="search-stats grid grid-cols-3 gap-4 text-center">
          <div className="stat">
            <div className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              1,248
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Jobs Scanned
            </div>
          </div>
          <div className="stat">
            <div className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              85%
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Match Threshold
            </div>
          </div>
          <div className="stat">
            <div className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              12
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Matches Found
            </div>
          </div>
        </div>
      </div>

      <div className="job-matches">
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
          Top Matches (In Progress)
        </h3>

        <div className="job-cards space-y-4">
          <div className="job-card my-5 bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 border-l-4 border-blue-600 dark:border-blue-500">
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Senior Frontend Developer
              </h4>
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                95% Match
              </span>
            </div>
            <div className="text-gray-600 dark:text-gray-400 mb-2">
              TechCorp Inc. • San Francisco, CA
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Looking for a skilled developer with{" "}
              <span className="job-keyword px-1 rounded">React</span> and{" "}
              <span className="job-keyword px-1 rounded">TypeScript</span>{" "}
              experience to join our team.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Posted 2 days ago
            </div>
          </div>

          <div className="job-card my-5 bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 border-l-4 border-blue-600 dark:border-blue-500">
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                React Developer
              </h4>
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                92% Match
              </span>
            </div>
            <div className="text-gray-600 dark:text-gray-400 mb-2">
              InnovateTech • Remote
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Join our remote team building{" "}
              <span className="job-keyword px-1 rounded">React</span>{" "}
              applications with modern tools and frameworks.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Posted 1 week ago
            </div>
          </div>

          <div className="job-card my-5 bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 border-l-4 border-purple-600 dark:border-purple-500">
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                UI Engineer
              </h4>
              <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                88% Match
              </span>
            </div>
            <div className="text-gray-600 dark:text-gray-400 mb-2">
              DesignWorks • New York, NY
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Create beautiful user interfaces with{" "}
              <span className="job-keyword px-1 rounded">CSS</span> and{" "}
              <span className="job-keyword px-1 rounded">JavaScript</span> for
              our design-focused clients.
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Posted 3 days ago
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Results Step with Reveal Animation
export const ResultsStep: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Score reveal animation
    gsap.fromTo(
      ".final-score",
      { scale: 0.5, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      }
    );

    // Job cards staggered reveal
    gsap.fromTo(
      ".result-job-card",
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.6,
        ease: "power2.out",
      }
    );

    // Match percentage counters
    gsap.utils.toArray<HTMLElement>(".match-percentage").forEach((el) => {
      const targetValue = Number.parseInt(el.getAttribute("data-value") || "0");
      gsap.fromTo(
        el,
        { innerText: "0%" },
        {
          innerText: `${targetValue}%`,
          duration: 1.5,
          snap: { innerText: 1 },
          ease: "power2.out",
        }
      );
    });

    // Confetti animation
    const confettiColors = ["#4a6cf7", "#8b5cf6", "#22c55e", "#f59e0b"];
    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti absolute w-2 h-2 rounded-full";
      confetti.style.backgroundColor =
        confettiColors[Math.floor(Math.random() * confettiColors.length)];
      confetti.style.top = "0";
      confetti.style.left = `${Math.random() * 100}%`;

      containerRef.current.appendChild(confetti);

      gsap.to(confetti, {
        y: `${300 + Math.random() * 300}px`,
        x: `${(Math.random() - 0.5) * 200}px`,
        rotation: `${Math.random() * 360}deg`,
        opacity: 0,
        duration: 1.5 + Math.random() * 2,
        ease: "power1.out",
        onComplete: () => confetti.remove(),
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="mt-8 relative overflow-hidden">
      <div className="results-container grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="final-score bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 text-center w-full ml-40">
            <div className="relative inline-block mb-4">
              <svg className="w-40 h-40" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#e0e0e0"
                  strokeWidth="8"
                  className="dark:stroke-gray-600"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#finalScoreGradient)"
                  strokeWidth="8"
                  strokeDasharray="240 283"
                  strokeDashoffset="0"
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
                <defs>
                  <linearGradient
                    id="finalScoreGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#4a6cf7" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <div className="text-4xl font-bold text-gray-800 dark:text-white">
                  85%
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
              Resume Score
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Your resume is well-optimized for tech roles
            </p>

            <div className="improvement-tips bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-left">
              <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                Improvement Tips
              </h4>
              <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                <li>• Add more quantifiable achievements</li>
                <li>• Include relevant certifications</li>
                <li>• Expand on your backend experience</li>
              </ul>
            </div>
          </div>

          <button className="ml-40 w-full mt-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all dark:bg-blue-500 dark:hover:bg-blue-600">
            Download Full Report
          </button>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            Recommended Jobs
          </h3>

          <div className="job-recommendations space-y-4">
            <div className="result-job-card my-5 bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 border-l-4 border-blue-600 dark:border-blue-500 relative">
              <div className="absolute top-4 right-4 bg-blue-600 dark:bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                <span className="match-percentage" data-value="95">
                  95%
                </span>{" "}
                Match
              </div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-1 pr-20">
                Senior Frontend Developer
              </h4>
              <div className="text-gray-600 dark:text-gray-400 mb-3">
                TechCorp Inc. • San Francisco, CA
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Looking for a skilled developer with React and TypeScript
                experience to join our team building innovative web
                applications.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  React
                </span>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  TypeScript
                </span>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  Frontend
                </span>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  UI/UX
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Posted 2 days ago
                </span>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors dark:bg-blue-500 dark:hover:bg-blue-600">
                  Apply Now
                </button>
              </div>
            </div>

            <div className="result-job-card my-5 bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 border-l-4 border-blue-600 dark:border-blue-500 relative">
              <div className="absolute top-4 right-4 bg-blue-600 dark:bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                <span className="match-percentage" data-value="92">
                  92%
                </span>{" "}
                Match
              </div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-1 pr-20">
                React Developer
              </h4>
              <div className="text-gray-600 dark:text-gray-400 mb-3">
                InnovateTech • Remote
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Join our remote team building React applications with modern
                tools and frameworks for clients worldwide.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  React
                </span>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  JavaScript
                </span>
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">
                  Remote
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Posted 1 week ago
                </span>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors dark:bg-blue-500 dark:hover:bg-blue-600">
                  Apply Now
                </button>
              </div>
            </div>

            <div className="result-job-card my-5 bg-white dark:bg-gray-700 rounded-xl shadow-lg p-6 border-l-4 border-purple-600 dark:border-purple-500 relative">
              <div className="absolute top-4 right-4 bg-purple-600 dark:bg-purple-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                <span className="match-percentage" data-value="88">
                  88%
                </span>{" "}
                Match
              </div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-1 pr-20">
                UI Engineer
              </h4>
              <div className="text-gray-600 dark:text-gray-400 mb-3">
                DesignWorks • New York, NY
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Create beautiful user interfaces with CSS and JavaScript for our
                design-focused clients.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded">
                  CSS
                </span>
                <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded">
                  JavaScript
                </span>
                <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded">
                  UI/UX
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Posted 3 days ago
                </span>
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors dark:bg-purple-500 dark:hover:bg-purple-600">
                  Apply Now
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition-colors dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200">
              View All 12 Matches
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
