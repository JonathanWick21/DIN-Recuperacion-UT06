import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-slate-900 text-amber-400 border-b-2 border-amber-600 shadow-lg">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center relative">
        
        <h1 className="text-3xl font-serif font-bold tracking-tighter">
          <Link to="/" onClick={closeMenu}>COSMERE<span className="text-white">WIKI</span></Link>
        </h1>
        
        <button 
          className="md:hidden text-3xl focus:outline-none hover:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✖' : '☰'}
        </button>

        <nav className="hidden md:block">
          <ul className="flex gap-8 font-medium">
            <li><Link to="/" className="hover:text-white">Inicio</Link></li>
            <li><Link to="/catalogo" className="hover:text-white">Catálogo</Link></li>
            <li><Link to="/admin" className="text-amber-200 hover:text-white">Admin</Link></li>
          </ul>
        </nav>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden bg-slate-800 border-t border-slate-700">
          <ul className="flex flex-col font-medium text-center">
            <li><Link to="/" onClick={closeMenu} className="block py-4 hover:bg-slate-700">Inicio</Link></li>
            <li><Link to="/catalogo" onClick={closeMenu} className="block py-4 hover:bg-slate-700">Catálogo</Link></li>
            <li><Link to="/admin" onClick={closeMenu} className="block py-4 text-amber-200 hover:bg-slate-700">Admin</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}