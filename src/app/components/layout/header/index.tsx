"use client";

import { useState, useEffect } from "react";
import Logo from "../logo";

const Header = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Detect if dark theme is applied on <html> or <body>
    const html = document.documentElement;
    setIsDark(html.classList.contains("dark"));
  }, []);

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <header className="navbar top-0 left-0 z-[999] w-full absolute no-print">
      <div className="container">
        <nav className="py-7">
          <div className="flex items-center gap-4 sm:gap-8">
            <div>
              <Logo />
            </div>

            <button
    onClick={handleDownloadPDF}
    className={`relative overflow-hidden cursor-pointer w-fit py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border rounded-full transition-all duration-300 ${
        isDark
            ? "bg-[#7f1d1d] border-[#991b1b] hover:bg-[#991b1b] shadow-lg" 
            : "bg-[#7f1d1d] border-[#7f1d1d] hover:bg-black"
    }`}
>
    <span className="relative z-10 text-xl font-medium text-white">
        Download PDF Resume
    </span>
</button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
