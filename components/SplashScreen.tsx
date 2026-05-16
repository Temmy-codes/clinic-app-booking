"use client";
import { useEffect, useState } from "react";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 2500);
    const done = setTimeout(() => onDone(), 3200);
    return () => {
      clearTimeout(timer);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div className={`fixed inset-0 bg-white flex flex-col items-center justify-center z-50 transition-opacity duration-700 ${fadeOut ? "opacity-0" : "opacity-100"}`}>
      <div className="flex flex-col items-center gap-4">
       
        <div className="relative flex items-center justify-center mb-2">
          <span className="absolute w-24 h-24 rounded-full bg-blue-100 animate-ping opacity-60"></span>
          <span className="absolute w-16 h-16 rounded-full bg-blue-200 animate-ping opacity-40" style={{ animationDelay: "0.3s" }}></span>
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center z-10">
            <span className="text-white text-2xl">🏥</span>
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-800 animate-pulse">
          Clinic<span className="text-blue-600">Ease</span>
        </h1>
        <p className="text-gray-400 text-sm tracking-widest uppercase animate-pulse">
          Your Health, Our Priority
        </p>
      </div>
    </div>
  );
}