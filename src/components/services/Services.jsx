import React from 'react';
import './Services.css';
import CmnTitle from '../title/CmnTitle';
import service from '../../assets/images/icon1.png';
import icon from '../../assets/images/cod-icon.png';
import icon1 from '../../assets/images/cod-icon1.png';
import icon3 from '../../assets/images/cod-icon3.png';
import icon4 from '../../assets/images/cod-icon4.png';
import icon5 from '../../assets/images/cod-icon5.png';
import icon6 from '../../assets/images/cod-icon6.png';
import icon7 from '../../assets/images/cod-icon7.png';
import graphic from '../../assets/images/graphic-designe.png'
import web from '../../assets/images/web-design.png'
import brand from '../../assets/images/brand-design.png'
import developer from '../../assets/images/devoloper.png'

const Service = () => {
  return (
    <div>
        <section class="cmn-gap">
        <div class="container">
            <CmnTitle title={'Service'} subTitle={'stand out form crowd lgnite creativity'} number={'02'} />
            <div class="service-box">
                <div class="row">
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="service-box-content">
                            <img src={graphic} alt="" />
                            <h5>graphic design</h5>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima reprehenderit totam,
                                numquam neque officiis</p>
                            <a href="#">read more</a>
                        </div>

                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="service-box-content">
                            <img src={web} alt="" />
                            <h5>web design</h5>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima reprehenderit totam,
                                numquam neque officiis</p>
                            <a href="#">read more</a>
                        </div>

                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="service-box-content">
                            <img src={brand} alt="" />
                            <h5>brand design</h5>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima reprehenderit totam,
                                numquam neque officiis</p>
                            <a href="#">read more</a>
                        </div>

                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="service-box-content">
                            <img src={developer} alt="" />
                            <h5>web devolopment</h5>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima reprehenderit totam,
                                numquam neque officiis</p>
                            <a href="#">read more</a>
                        </div>

                    </div>
                </div>
            </div>

            <div class="service-box-bottom">
                <ul>
                    <li>
                        <span>80%</span>
                        <img src={icon} alt="" />
                        <p>VS Code</p>
                    </li>
                    <li>
                        <span>80%</span>
                        <img src={icon1} alt="" />
                        <p>Figma</p>
                    </li>
                    <li>
                        <span>80%</span>
                        <img src={icon3} alt="" />
                        <p>Wordpress</p>
                    </li>
                    <li>
                        <span>80%</span>
                        <img src={icon4} alt="" />
                        <p>Webflow</p>
                    </li>
                    <li>
                        <span>80%</span>
                        <img src={icon5} alt="" />
                        <p>Framer</p>
                    </li>
                    <li>
                        <span>80%</span>
                        <img src={icon6} alt="" />
                        <p>Sketch</p>
                    </li>
                    <li>
                        <span>80%</span>
                        <img src={icon7} alt="" />
                        <p>Html5</p>
                    </li>

                </ul>
            </div>
        </div>

    </section>

    </div>
  )
}

export default Service