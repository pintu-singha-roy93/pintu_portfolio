import React from 'react';
import './Testimonials.css';
import CmnTitle from '../title/CmnTitle';
import client from '../../assets/images/clint-img1.png';
import "../../../node_modules/slick-carousel/slick/slick.css";
import "../../../node_modules/slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-regular-svg-icons';

const data = [
    {
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been',
        title:'Executive Vice Chairman & CEO',
        subTitle: 'Happiest Mindd',
        img: 'https://image.freepik.com/free-vector/luxury-letter-e-logo-design_1017-8903.jpg'
    },
     
    {
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been',
        title:'Executive Vice Chairman & CEO',
        subTitle: 'Happiest Minds',
        img: 'https://image.freepik.com/free-vector/luxury-letter-e-logo-design_1017-8903.jpg'
    },
    {
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been',
        title:'Executive Vice Chairman & CEO',
        subTitle: 'Happiest Minds',
        img: 'https://image.freepik.com/free-vector/luxury-letter-e-logo-design_1017-8903.jpg'
    },
    {
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been',
        title:'Executive Vice Chairman & CEO',
        subTitle: 'Happiest Minds',
        img: 'https://image.freepik.com/free-vector/luxury-letter-e-logo-design_1017-8903.jpg'
    },
    {
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been',
        title:'Executive Vice Chairman & CEO',
        subTitle: 'Happiest Minds',
        img: 'https://image.freepik.com/free-vector/luxury-letter-e-logo-design_1017-8903.jpg'
    }
]   

const Testimonial = () => {
    var settings = {
        dots: false,
        infinite: true,
        arrows:false,
        autoplay:true,
        speed: 300,
        adaptiveHeight:false,
        slidesToShow: 3,
        slidesToScroll: 1
      };
  return (
    <div>
            <div className="blog cmn-gap pt-0">
        <div className="container">
        <CmnTitle title={'Testimonial'} subTitle={"What they're saying about my work"} number={'03'} />
            <div className="testimonial_slider">
            <Slider {...settings}>
                {data.map((d) => (
                    <div className="testimonial_slider_content">
                    <div className="clint-box">
                        <div className="star-icon">
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                        </div>
                        <p>{d.para}</p>
                        <div className="clint-content">
                            <div className="clint-img">
                                <figure>
                                    <img src={client} alt="" />
                                </figure>
                            </div>
                            <div className="clint-txt">
                                <h3>{d.title}</h3>
                                <p>{d.subTitle}</p>
                            </div>
                        </div>
                    </div>
                    </div>
                ))}
                </Slider> 
            </div>
        </div>

    </div>

    </div>
  )
}




export default Testimonial