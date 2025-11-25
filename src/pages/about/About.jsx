import React from 'react';
import './About.css';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Inner from '../../components/innerbanner/Inner';
import inban from '../../assets/images/images.jpg';
import AboutSec from '../../components/about/AboutSec';
import Preloader from '../../components/preloader/Preloader';


const About = () => {
  return (
    <div id='about-inner'>
      <Preloader />
      <Header />
      <Inner title={'About'} src={inban} />
      <AboutSec /> 
      <Footer />

    </div>
  )
}

export default About