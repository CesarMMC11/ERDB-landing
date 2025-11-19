import React from 'react'
import '../css/contacto.css'

function Contacto() {
    return(
        <>
        <div className='contact-form'>

            <div className='formulario'>
                <h3>Contacto</h3>
                <input type="text" placeholder='Nombre y Apellido' />
                <input type="email" placeholder='Email' />
                <textarea type="text"  placeholder='Ingresa tu Mensaje' />

                <button>Enviar</button>
            </div>
            
            <div className="separador"></div>

            <div className='redes-sociales'>

                <h3>Nuestras Redes Sociales </h3>
                <div className='social-med'>
                    <img src="../public/images/ws.png" alt="" />
                    WhatsApp: +58 04242853055 <br />
                </div>

                <div className='social-med'>
                    <img src="../public/images/instagram.avif" alt="" />
                    Instagram: elrincondelbarista_
                </div>

                <div className='social-med'>
                    <img src="../public/images/facebook.webp" alt="" />
                    Facebook: el Rincon del Barista_
                </div>

                <div className='social-med'>
                    <img src="../public/images/tt.avif" alt="" />
                    Tik Tok: elrincondelbarista_
                </div>
            </div>
        </div>
        </>
    )
}

export default Contacto;