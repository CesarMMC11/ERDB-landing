import React from 'react'
import '../css/ubi.css'

function Ubi() {
    return(
        <>
        <div className='titulo-historia'>
                <h2>Ubicacion y Horarios</h2>
            </div>
        <div className='ubicacion'>
            <div className='ubi'>
                <p>
                    Estamos ubicados en: <br />

                📍Altamira, Caracas. Edificio Parque Cristal, Planta
                    Baja, Local 5 y 6. <br />

                Horario de: 
                Lunes a Sabado de 6:00 am a 6:00 pm. <br />

                📍San Antonio de los Altos, Recta de las minas.
                    <br />
                Horario de:
                Lunes a Domingo de 6:30 am a 7:00 pm.
                </p>
            </div>


            <div className='section-img'>
                <div className='PQ'>
                    <img src="../public/images/PQ.jpg" alt="Parque Cristal" />
                    <h3>Parque Cristal</h3>
                </div>

                <div className='SA'>
                    <img src="../public/images/SA.jpg" alt="San Antonio" />
                    <h3>San Antonio de los Altos</h3>
                </div>
            </div>
        </div>
        </>
    )
}

export default Ubi;