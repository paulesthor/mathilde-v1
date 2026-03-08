import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Realisations from './pages/Realisations';
import Prestations from './pages/Prestations';
import Creations from './pages/Creations';
import Dispo from './pages/Dispo';
import About from './pages/About';
import Contact from './pages/Contact';

// Placeholder Pages



function App() {
    return (
        <HashRouter>
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/realisations" element={<Realisations />} />
                        <Route path="/prestations" element={<Prestations />} />
                        <Route path="/creations" element={<Creations />} />
                        <Route path="/dispo" element={<Dispo />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    );
}

export default App;
