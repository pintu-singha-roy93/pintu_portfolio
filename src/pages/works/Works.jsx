import React from 'react';
import './Works.css';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Inner from '../../components/innerbanner/Inner';
import inban from '../../assets/images/images2.jpg';
import Trust from '../../components/trust/Trust';

const Works = () => {
  return (
    <div id='works-inn'>
        <Header />
        <Inner title={'Works'} src={inban}/>
        <Trust />
        <Footer />                      
    </div>
  )
}

export default Works