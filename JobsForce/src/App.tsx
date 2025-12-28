"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ResumeScene from "./components/ResumeScene";
import ProgressBar from "./components/ProgressBar";
import ThemeToggle from "./components/ThemeToggle";
import BackgroundAnimation from "./components/BackgroundAnimation";
import "./App.css";
import {
  FileUpload,
  AnalyzingStep,
  ScoringStep,
  SearchingStep,
  ResultsStep,
} from "./components/StepAnimations";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      id: 0,
      title: "Upload Your Resume",
      description:
        "Start by uploading your resume to begin the analysis process.",
    },
    {
      id: 1,
      title: "Analyzing Resume",
      description:
        "Our AI is analyzing your resume's content, structure, and keywords.",
    },
    {
      id: 2,
      title: "Calculating Score",
      description:
        "Evaluating your skills and experience against industry standards.",
    },
    {
      id: 3,
      title: "Searching Jobs",
      description: "Finding the best job matches based on your profile.",
    },
    {
      id: 4,
      title: "Recommendations Ready",
      description:
        "View your personalized job recommendations and resume score.",
    },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const sections = gsap.utils.toArray<HTMLElement>(".section");

    // Create a timeline for each section
    sections.forEach((section, i) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top center",
          end: "bottom center",
          scrub: true,
          onEnter: () => setCurrentStep(i),
          onEnterBack: () => setCurrentStep(i),
          onUpdate: (self) => {
            if (i === Number(self.trigger!.id)) {
              setProgress(self.progress);
            }
          },
        },
      });

      // Add animations specific to each section
      tl.to(`.step-${i}`, { opacity: 1, y: 0, duration: 0.5 }, 0).to(
        `.step-${i}`,
        { opacity: 0.3, y: -20, duration: 0.5 },
        0.8
      );
    });

    // Main scroll animation for the 3D model
    gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      },
    });

    const elements = heroRef.current!.children;

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isDarkMode ? "dark" : ""
      }`}
      ref={containerRef}
    >
      <div className="relative">
        <BackgroundAnimation currentStep={currentStep} />

        <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            JobsForce
          </div>
          <ThemeToggle
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        </header>

        <div
          ref={heroRef}
          className="h-screen flex flex-col justify-center items-center text-center px-8"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 max-w-4xl text-gray-900">
            We will cook up the <br />
            <span className="text-blue-600">
              Perfect recipe for your career
            </span>
          </h1>
          <p className="text-xl max-w-2xl mb-8 text-gray-600 dark:text-gray-300">
            Upload your resume and get matched with the perfect jobs in seconds
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors dark:bg-blue-700 dark:hover:bg-blue-800">
            Get Started
          </button>
        </div>

        <div className="fixed inset-0 pointer-events-none z-10">
          <div className="absolute inset-0 z-20">
            {/* <ResumeScene
              progress={progress}
              currentStep={currentStep}
              isDarkMode={isDarkMode}
            /> */}
          </div>
          <ProgressBar
            progress={progress * 100}
            currentStep={currentStep}
            steps={steps}
          />
        </div>

        {/* {steps.map((step, index) => (
          <section
            key={step.id}
            id={`step-${step.id}`}
            className={`section step-${step.id} min-h-screen flex justify-center items-center px-8 py-16`}
          >
            <div className="max-w-4xl w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-2xl p-8 shadow-xl dark:shadow-blue-900/20">
              <h2 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                {step.title}
              </h2>
              <p className="text-lg mb-8 text-gray-700 dark:text-gray-300">
                {step.description}
              </p>

              {index === 0 && (
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-12 text-center mt-8 cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                  <div className="mb-4 text-gray-500 dark:text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12 mx-auto"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Drag &amp; drop your resume here or{" "}
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">
                      browse files
                    </span>
                  </p>
                </div>
              )}

              {index === 4 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2 dark:text-white">
                      Resume Score
                    </h3>
                    <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 my-4">
                      85%
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">
                      Your resume is well-optimized for tech roles
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <h3 className="text-xl font-semibold mb-4 dark:text-white">
                      Recommended Jobs
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 relative">
                        <h4 className="text-lg font-semibold dark:text-white">
                          Senior Frontend Developer
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                          TechCorp Inc. • San Francisco, CA
                        </p>
                        <div className="absolute top-4 right-4 bg-blue-600 dark:bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          95% Match
                        </div>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 relative">
                        <h4 className="text-lg font-semibold dark:text-white">
                          React Developer
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                          InnovateTech • Remote
                        </p>
                        <div className="absolute top-4 right-4 bg-blue-600 dark:bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          92% Match
                        </div>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 relative">
                        <h4 className="text-lg font-semibold dark:text-white">
                          UI Engineer
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                          DesignWorks • New York, NY
                        </p>
                        <div className="absolute top-4 right-4 bg-blue-600 dark:bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          88% Match
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        ))} */}
        {steps.map((step, index) => (
          <section
            key={step.id}
            id={`step-${step.id}`}
            className={`section step-${step.id} min-h-screen flex justify-center items-center px-4 py-16 md:py-24 transition-colors duration-300`}
          >
            <div className="section-content max-w-4xl w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-xl dark:shadow-2xl transition-all duration-300">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                {step.title}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                {step.description}
              </p>

              {index === 0 && <FileUpload />}
              {index === 1 && <AnalyzingStep />}
              {index === 2 && <ScoringStep />}
              {index === 3 && <SearchingStep />}
              {index === 4 && <ResultsStep />}
            </div>
          </section>
        ))}

        <footer className="bg-gray-50 dark:bg-gray-900 py-16 px-8 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
              <div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6">
                  JobsForce
                </div>
                <p className="text-gray-600 dark:text-gray-400 max-w-md">
                  We will cook up the Perfect recipe for your career
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 dark:text-white">
                    Product
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="#features"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Features
                      </a>
                    </li>
                    <li>
                      <a
                        href="#pricing"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Pricing
                      </a>
                    </li>
                    <li>
                      <a
                        href="#testimonials"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Testimonials
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 dark:text-white">
                    Company
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="#about"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        About Us
                      </a>
                    </li>
                    <li>
                      <a
                        href="#careers"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Careers
                      </a>
                    </li>
                    <li>
                      <a
                        href="#contact"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 dark:text-white">
                    Legal
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="#privacy"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Privacy Policy
                      </a>
                    </li>
                    <li>
                      <a
                        href="#terms"
                        className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                      >
                        Terms of Service
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm">
              <p>
                &copy; {new Date().getFullYear()} JobsForce. All rights
                reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
