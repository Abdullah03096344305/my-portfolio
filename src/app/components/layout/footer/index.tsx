import Logo from "../logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 sm:py-14 flex items-center justify-center">
      <div className="container">
        <div className="flex flex-col gap-4 items-center">
          <div className="relative flex items-center w-full">
            <div className="flex-grow h-px bg-gray-300" />
            <div className="mx-4">
              <Logo />
            </div>
            <div className="flex-grow h-px bg-gray-300" />
          </div>
          
          <div className="text-center space-y-2">
            <p className="text-gray-600 font-medium">
              Built with Passion by{" "}
              <span className="text-[#7f1d1d] font-bold">Abdullah Nazir Awan</span>
            </p>
            
            <p className="text-sm text-gray-500">
              © {currentYear} • Full Stack & AI Developer • UET Lahore
            </p>

            <div className="flex justify-center gap-4 text-sm mt-2">
              <a 
                href="https://github.com/abdullah03096344305" 
                target="_blank" 
                className="hover:text-[#7f1d1d] transition-colors"
              >
                GitHub
              </a>
              <span className="text-gray-300">|</span>
              <a 
                href="https://linkedin.com/in/abdullah-nazir-awan-26002a262" 
                target="_blank" 
                className="hover:text-[#7f1d1d] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;