import React from 'react';
import './Service.css';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Inner from '../../components/innerbanner/Inner';
import inban from '../../assets/images/images1.jpg';
import Services from '../../components/services/Services';

const Service = () => {
  return (
    <div id='service_inn'>
        <Header />
        <Inner title={'Service'} src={inban}/>
        <Services />
        <Footer />
    </div>
  )
}

export default Service