import { useState, useEffect } from "react";

export const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Effect pour vérifier si on a atteint le bas de la page
  useEffect(() => {
    const handleScroll = () => {
      // Si on est proche du bas de la page, on affiche le footer
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    isVisible && (
      <footer className="fixed bottom-0 w-full z-40 bg-[rgba(10,10,10,0.8)] backdrop-blur-lg border-t border-white/10 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex justify-start items-center h-16">
            <p className="text-gray-300 text-sm">
              © KW<span className="text-blue-500">.dev</span> 2025
            </p>
          </div>
        </div>
      </footer>
    )
  );
};
