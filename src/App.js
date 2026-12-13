import './App.css';
import Footer from './components/Footer/Footer';
import Nav from './components/Nav/Nav';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
// import Skills from './Pages/Skills/Skills';
import Projects from './Pages/Projects/Projects';
import Resume from './Pages/Resume/Resume';
import Contact from './Pages/Contact/Contact';

// import Experience from './Pages/Experience/Experience';


function App() {
  return (
    <div className="App">
      <Nav />
      <main>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div >
  );
}

export default App;
