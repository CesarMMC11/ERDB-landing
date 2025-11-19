import react from 'react';
import '../css/galeria.css'

function Galeria() {
    return(
        <>
        <div className='titulo-historia'>
                <h2>Galeria de Imagenes</h2>
            </div>
        <div className='galeria-contenedor'>
        
            <div className='contenedor-imagen'>
                <div className='bloque-superior'>
                    <div className='foto1'>
                        <img src="../public/images/cafeteria.jpg" alt="cafeteria" />
                    </div>
                    <div className='foto2'>
                        <img src="../public/images/baristas.jpg" alt="baristas" />
                    </div>
                </div>

                <div className='bloque-inferior'>
                    <img src="../public/images/galeria.jpg" alt="cafe" />
                    <img src="../public/images/clientes.jpg" alt="clientes" />
                    <img src="../public/images/iced coffee.jpg" alt="" />
                    <img src="../public/images/guayoyo.jpg" alt="" />

                </div>
            </div>
        </div>

        </>
    )
}

export default Galeria;