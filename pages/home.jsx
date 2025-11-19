import React from 'react';

import Navbar from '../src/components/navbar';
import Header from '../src/components/header';
import Carrusel from '../src/components/carrusel';
import Menu from '../src/components/menu'
import Galeria from '../src/components/galeria'
import AboutUs from '../src/components/nosotros'
import Ubi from '../src/components/ubi'
import Contacto from '../src/components/contacto';
import Footer from '../src/components/footer'

const Home = () => {
    return (
        <>
        <Navbar />
        <Header />
        <Carrusel />
        <Menu />
        <Galeria/>
        <AboutUs/>
        <Ubi />
        <Contacto />
        <Footer />
        </>
    )
}

export default Home;