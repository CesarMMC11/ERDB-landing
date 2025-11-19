import React from 'react';
import '../css/header.css'

function Header() {
    return (
        <>
        <div className='contenedor-header'>
            <div className='title-header'>
                <h1>EL RINCÓN DEL BARISTA</h1>
            </div>
            <div className='text-header'>
                <p>Somos el rincón favorito de los amantes del café. 
                En cada taza servimos pasión, calidad y atención personalizada. 
                Visítanos y descubre por qué somos la cafetería número uno del lugar.</p>
            </div>
        </div>
        </>
    )
}

export default Header;