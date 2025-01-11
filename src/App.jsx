import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import About from './About'
import Home from './Home'
import Skill from './Skill'
import Contact from './Contact'
import { useEffect } from 'react'
import Aos from 'aos'
function App() {
 
  useEffect(() => {
    // Initialize AOS
    Aos.init({
      duration: 2000,
      once:true,
    });

    // Optionally refresh AOS animations when the component mounts
    Aos.refresh();
  }, []);
  return (
    <>
      <Routes>
        {/* <Route path='/' element={<Nav />} /> */}
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/skill' element={<Skill />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
