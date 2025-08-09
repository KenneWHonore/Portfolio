import { useState } from 'react';
import './App.css'
import { LoadingScreen } from './components/sections/LoadingScreen'
import "./index.css";
import { Navbar } from './components/sections/Navbar';
import { MobileMenu } from './components/sections/MobileMenu';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Projects } from './components/sections/projects';
import { Design } from './components/sections/Design';
import { Contact } from './components/sections/contact';
import { Footer } from './components/Footer';

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}{" "}
      <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"
        } bg-black text-gray-100`}
      >
       <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
       <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
       <Home />
       <About />
       <Projects />
       <Design /> 
       <Contact />
       <Footer />
      </div>
    </>
  )
}

export default App
