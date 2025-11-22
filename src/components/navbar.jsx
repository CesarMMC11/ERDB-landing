import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/navbar.css";

function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

return (
<div className="contenedor-nav">
    <div className="logo-nav">
    <img src="/images/logo.png" alt="logo" />
    <h1>EL RINCÓN DEL BARISTA</h1>
    </div>

</div>
);
}

export default Navbar;
