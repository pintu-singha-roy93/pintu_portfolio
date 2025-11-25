import React from 'react';
import './TrustSlider.css';
import "../../../node_modules/slick-carousel/slick/slick.css";
import "../../../node_modules/slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const TrustSlider = () => {
    var settings = {
        dots: false,
        infinite: true,
        arrows:false,
        autoplay:true,
        speed: 300,
        slidesToShow: 7,
        slidesToScroll: 1
      };
  return (
    <div className='slide'>
        <Slider {...settings}>
        {data.map((d) => (
            <div>
                <img src={d.img} alt='' />
            </div>
        ))}
        </Slider>

    </div>
  )
}

const data = [
    {
        img: 'https://image.freepik.com/free-vector/luxury-letter-e-logo-design_1017-8903.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/3d-box-logo_1103-876.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/blue-tech-logo_1103-822.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/colors-curl-logo-template_23-2147536125.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/blue-tech-logo_1103-822.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/blue-tech-logo_1103-822.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/blue-tech-logo_1103-822.jpg'
    },
    {
        img: 'https://image.freepik.com/free-vector/blue-tech-logo_1103-822.jpg'
    }
]

export default TrustSlider