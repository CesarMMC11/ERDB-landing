import React, { useState } from 'react';
import '../css/navbar.css';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
        <div className='contenedor-nav'>
            <div className='logo-nav'>
                <img src="../public/images/logo.png" alt="logo" />
                <h2>ERDB</h2>
            </div>

            {/* Botón hamburguesa / X */}
            <div 
                className={`hamburger ${menuOpen ? "open" : ""}`} 
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </div>

            {/* Menú de secciones */}
            <div className={`secciones-nav ${menuOpen ? "open" : ""}`}>
                <nav>
                    <a href="#" onClick={() => setMenuOpen(false)}>Menú</a>
                    <a href="#" onClick={() => setMenuOpen(false)}>Reservas</a>
                    <a href="#" onClick={() => setMenuOpen(false)}>Historia</a>
                </nav>
            </div>
        </div>
        </>
    )
}

export default Navbar;
