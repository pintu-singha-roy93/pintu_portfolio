import React from 'react';
import Header from '../../components/header/Header';
import Banner from '../../components/banner/Banner';
import Footer from '../../components/footer/Footer';
import AboutSec from '../../components/about/AboutSec';
import Trust from '../../components/trust/Trust';
import Service from '../../components/services/Services';
import Testimonial from '../../components/testimonials/Testimonials';
import Blog from '../../components/blogs/Blogs';
import Preloader from '../../components/preloader/Preloader';


const Home = () => {

//   window.onload = function () {
//     setTimeout(function () {
//         var loader = document.querySelector(".preloader-container");
//         loader.classList.add("active_new");
//     }, 800);

//     const spans = document.querySelectorAll(".preloader-text span");
//     spans.forEach((span, index) => {
//         setTimeout(() => {
//             span.style.opacity = "1";
//             span.style.animation = " expandWidth 10s forwards, fadeOut 2s forwards";
//         }, index * 100);
//     });

// };

  return (
    <div id='homePage'>
    <Preloader />
    <Header/>
    <Banner />
    <main className='main-body'>
    <AboutSec />
    <Trust />
    <Service />
    <Testimonial />
    <Blog />
    </main>
    <Footer />

    {/* <div className="preloader-container">
                <div class="preloader">
                    <div class="preloader__box">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
                <div className="preloader-text">
                    <span>P</span><span>I</span><span>N</span><span>T</span><span>U</span><br /><span>P</span><span>O</span><span>R</span><span>O</span><span>T</span><span>F</span><span>O</span><span>L</span><span>I</span><span>O</span>
                </div>
            </div> */}
    </div>
  )
}

export default Home