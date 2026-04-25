"use client";

export default function Projects() {
  return (
    <main className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-5 py-24">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#e8f7ef] to-[#f0faf5] flex items-center justify-center">
            <span className="text-6xl">🚧</span>
          </div>
          
          <h1 className="text-[#1a3d2b] text-3xl md:text-4xl font-bold font-serif">
            No Current Projects
          </h1>
          
          <p className="text-gray-500 text-lg max-w-md leading-relaxed">
            We're currently not running any active projects. Please check back later for updates on our conservation initiatives.
          </p>
          
          <div className="mt-4 px-6 py-3 rounded-full bg-[#e8f7ef] text-[#00a650] text-sm font-bold">
            Coming Soon
          </div>
        </div>
      </div>
    </main>
  );
}