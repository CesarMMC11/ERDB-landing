import React from 'react';
import '../css/nosotros.css'

function AboutUs() {
    return (
        <>
        <div className='titulo-historia'>
                <h2>Sobre Nosotros</h2>
            </div>
        <div className='nosotros-contenedor'>
            <div className='historia-contenedor'>
                <h3>Nuestra Historia  ☕</h3>
                <p>Todo comenzó con una taza de café compartida entre amigos. 
                    No era cualquier café: era ese que despierta conversaciones, 
                    inspira ideas y reconforta el alma. 
                    En medio del bullicio de la ciudad, 
                    soñamos con crear un espacio donde 
                    cada sorbo tuviera propósito, 
                    donde el aroma del café recién molido 
                    se mezclara con risas, libros abiertos y
                    momentos que merecen ser recordados.</p>
                <br />
                <p>Así nació nuestra cafetería: 
                    un rincón acogedor donde el café es 
                    protagonista, pero la experiencia lo es todo. 
                    Nos apasiona seleccionar granos de origen 
                    latinoamericano, tostarlos con cuidado 
                    y preparar cada bebida como si fuera 
                    la primera. Creemos en la hospitalidad 
                    sincera, en los postres caseros que 
                    saben a hogar, y en el poder de una 
                    buena conversación.</p>
                <br />
                <p>Aquí no solo servimos café. 
                    Servimos comunidad, creatividad y 
                    pausa. Porque en un mundo que corre, 
                    nosotros elegimos detenernos… </p>
                    <br />
                    <p>
                        y disfrutar.
                    </p>
            </div>

            <div className='imagenes-personal'>
                <div className='img1'>
                <img src="../public/images/team.jpg" alt="" />
                <div className='sobreimagen'>Nuestro Equipo </div>
                </div>

                <div className='img1'>
                <img src="../public/images/fundador.jpg" alt="" />
                <div className='sobreimagen1'>Nuestro Fundador </div>
                </div>

                <div className='img1'>
                <img src="../public/images/lugar.jpg" alt="" />
                <div className='sobreimagen2'>Nuestra Casa </div>
                </div>
                

            </div>
        </div>
        </>
    )
}

export default AboutUs;