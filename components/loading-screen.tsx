"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate initial loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-700 ease-out ${
        progress === 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Full screen cover background image */}
      <Image
        src="/images/homepage/futurism-perspective-digital-nomads-lifestyle 1.png"
        alt="SkillKwiz Loading Screen"
        fill
        priority
        className="object-cover w-full h-full brightness-75"
      />

      {/* Dark gradient overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/60 to-slate-950/80" />

      {/* Central Branding & Progress Loader */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-md">
        {/* Glowing Logo Card */}
        <div className="bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-2xl mb-8 transform animate-pulse border border-white/20 flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="SkillKwiz Logo"
            width={48}
            height={48}
            className="w-12 h-12 object-contain"
          />
          <div className="flex flex-col text-left">
            <span className="font-extrabold text-2xl text-[#69226F] leading-tight tracking-tight">
              SkillKwiz
            </span>
            <span className="text-xs text-slate-700 font-semibold leading-none">
              How much do you know?
            </span>
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2 drop-shadow-md">
          Skill Assessment Solutions
        </h2>
        <p className="text-slate-300 text-sm mb-6 font-medium">
          Loading your verified assessment environment...
        </p>

        {/* Progress Bar */}
        <div className="w-64 md:w-80 bg-white/20 rounded-full h-2 overflow-hidden shadow-inner backdrop-blur-sm">
          <div
            className="bg-gradient-to-r from-[#f6c648] via-[#f73e5d] to-[#48caed] h-full transition-all duration-200 ease-out rounded-full shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <span className="text-white/80 text-xs font-semibold mt-3 tracking-widest uppercase">
          {progress}%
        </span>
      </div>
    </div>
  );
}
