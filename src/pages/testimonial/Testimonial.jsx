import React from 'react';
import './Testimonial.css';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Inner from '../../components/innerbanner/Inner';
import inban from '../../assets/images/images3.jpg';
import Testimonials from '../../components/testimonials/Testimonials';


const Testimonial = () => {
  return (
    <div id='testimonial-inn'>
        <Header />
        <Inner title={'Testimonial'} src={inban}/>
        <Testimonials />
        <Footer />
    </div>
  )
}

export default Testimonial