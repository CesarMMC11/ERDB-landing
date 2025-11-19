import React from 'react';
import '../css/footer.css'

function Footer() {
    return(
        <>
        <div className='footer-container'>
                <h2>EL RINCON DEL BARISTA</h2>

            <div className='footer-sec1'>
                <div className='info-footer'>
                <ul>
                    <li>Información de contacto</li>
                    <li>Redes sociales</li>
                    <li>Avisos legales</li>
                    <li>Ubicación</li>
                </ul>
                </div>

                    <div className='img-logo'>
                    <img src="../public/images/logo.png" alt="" />
                    </div>
            </div>

            <div className='footer-sec2'>
                <div className='info-footer2'>
                    <ul>
                        <li>Sobre nosotros</li>
                        <li>Servicios</li>
                        <li>términos y condiciones</li>
                        <li>Políticas de privacidad</li>
                    </ul>

                    <div className='nombre-final'>
                        <ul>
                            <li>© 2025 El Rincón del Barista. Todos los derechos reservados.</li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>

        </>
    )
}

export default Footer;