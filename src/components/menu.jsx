import React from "react";
import "../css/menu.css"

function Menu() {
    return(
        <>
        <div className="menu-container">
            <div className="title-cafes">
                <h2>Nuestro Menú</h2>
                <h2>Cafés</h2>
                <img src="../public/images/logo.png" alt="" />
            </div>
            
            <div className="cafe-container">
                <div className="hot-coffee">
                        <h3>Calientes</h3>
                    <p>Expresso ....................................... 2$</p>
                    <p>Americano ................................... 2$</p>
                    <p>Café Latte....................................... 2$</p>
                    <p>Cappuccino................................... 2$</p>
                    <p>Macchiato ..................................... 2$</p>
                    <p>Mocaccino...................................... 2$</p>
                    <p>Flat white...................................... 2$</p>
                    <img src="../public/images/cafe.jpg" alt="" />
                </div>

                <div className="separador"></div>

                <div className="ice-coffee">
                        <h3>Frios</h3>
                    <p>Cold brew...................................... 2$</p>
                    <p>Iced coffee..................................... 2$</p>
                    <p>Affogato ........................................ 2$</p>
                    <p>Frappé ............................................ 2$</p>
                    <p>Café helado con leche .................... 2$</p>
                    <img src="../public/images/iced coffee.jpg" alt="" />
                </div>
            </div>

            <div className="button-coffee">
                    <button type="">Descargar Menú</button>
                </div>
        </div>
        </>
    )
}

export default Menu;