"use client";

import Image from "next/image";

interface HeroImageProps {
  monthLabel: string;
}

export default function HeroImage({ monthLabel }: HeroImageProps) {
  return (
    <div className="relative w-full bg-gradient-to-b from-blue-400 to-blue-500 rounded-t-lg overflow-hidden">
      {/* Placeholder image - in production, swap with actual month images */}
      <div className="relative w-full h-64 sm:h-72 md:h-80 bg-gradient-to-br from-orange-300 via-pink-300 to-purple-300 flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-2">
            {monthLabel.split(" ")[0]}
          </h3>
          <p className="text-xl text-white/80 drop-shadow-md">
            {monthLabel.split(" ")[1]}
          </p>
        </div>
      </div>

      {/* Wall Calendar Aesthetic: Spiral Holes (Left Side) */}
      <div className="absolute left-6 top-0 bottom-0 flex flex-col justify-around py-8">
        <div className="w-6 h-6 bg-gray-400 rounded-full shadow-md border-2 border-gray-500" />
        <div className="w-6 h-6 bg-gray-400 rounded-full shadow-md border-2 border-gray-500" />
      </div>

      {/* Wall Calendar Aesthetic: Spiral Holes (Right Side) */}
      <div className="absolute right-6 top-0 bottom-0 flex flex-col justify-around py-8">
        <div className="w-6 h-6 bg-gray-400 rounded-full shadow-md border-2 border-gray-500" />
        <div className="w-6 h-6 bg-gray-400 rounded-full shadow-md border-2 border-gray-500" />
      </div>

      {/* Nail Hole (Center Top) */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
        <div className="relative w-4 h-4">
          <div className="absolute inset-0 bg-gray-500 rounded-full shadow-lg" />
          <div className="absolute inset-1 bg-gray-700 rounded-full" />
          <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-gray-300 rounded-full" />
        </div>
      </div>

      {/* Wood texture effect at top (simulating hanging) */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-b from-gray-800 to-transparent opacity-30" />
    </div>
  );
}