import React from 'react';
import { useRef, useEffect } from "react";
import './Banner.css';
import dots from '../../assets/images/dots.png';
import banner from '../../assets/images/banner.jpg';
import { Link } from "react-router-dom";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { faHeadset } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const Banner = () => {
    useGSAP(() => {
        gsap.from(".text, .sub-heading", { y: 200, duration: 1, opacity: 0, delay: 0.8 });
        gsap.from(".banner-sub-par", { y: 220, duration: 1, opacity: 0, delay: 1.2 });
        gsap.to(".left-dots", { x: 440, opacity: 0, delay: 1.5, duration: 2.1, repeat: -1, });
        gsap.to(".right-dots", { x: -440, opacity: 0, delay: 1.5, duration: 2.1, repeat: -1, });
    })

    return (
        <div>
            <section className="banner-sec">
                <figure>
                    <img src={banner} alt="" />
                </figure>
                <div className="container">
                    <img src={dots} alt="" className='left-dots' />
                    <div className="banner-content">
                        <span className="sub-heading">welcome to my portfolio</span>
                        <h1 className="text">
                            <p>I am pintu</p>
                            <p>
                                <span className="word wisteria">Html Devoloper</span>

                            </p>
                        </h1>
                        <div className='banner-sub-par'>
                            <p className="banner-sub-para">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad deleniti
                                nesciunt nemo, vel voluptas expedita temporibus unde itaque molestias, dolor illum veniam
                                earum? Eveniet enim porro veritatis autem ad explicabo.</p>
                            <a href="pintu_resume1.pdf" download="pintu_resume" className="banner-sub-btn cmn-btn border">Dounload CV <span><i className="fas fa-download"></i></span></a>
                        </div>
                    </div>

                    <img src={dots} alt="" className='right-dots' />
                </div>

                <div className="banner-bottom">
                <div className='container'>
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="text-media">
                                <span>Follow On&nbsp; :</span>

                                <ul>
                                    <li><Link href="#">Facebook</Link></li>
                                    <li><Link href="#">Instragram</Link></li>
                                    <li><Link href="#">Linkedin</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6 text-media-right-box">
                            <h2>About Me</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla possimus quae autem velit accusamus? Tempora fuga velit illum. Minima quas aperiam tempora sequi odit eveniet deleniti totam dolorem inventore alias?</p>
                            <div className="text-media-right">
                                <div className="text-media-box">
                                    <span>call for more info</span>
                                    <Link href="#">(+91)8367807213</Link>
                                </div>
                                <div className="text-media-icon">
                                    <span><FontAwesomeIcon icon={faHeadset} /></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </section>
        </div>
    )
}

export default Banner