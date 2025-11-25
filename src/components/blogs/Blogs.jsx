import React from 'react';
import './Blogs.css'
import CmnTitle from '../title/CmnTitle';
import blogImg1 from '../../assets/images/blog-img1.png';
import blogImg2 from '../../assets/images/blog-img2.png';
import blogImg3 from '../../assets/images/blog-img3.png';

const Blog = () => {
  return (
    <div>
            <div className="blog cmn-gap pt-0">
        <div className="container">
        <CmnTitle title={'My Latest Blog'} subTitle={"Mastering the art of efficent movement"} number={'04'} />
            <div className="row blog-rw">
                <div className="col-lg-4 col-md-6 blog-col">
                    <div className="blog-box">
                        <figure>
                            <img src={blogImg1} alt="" />
                            <span className="date-wrap">15th JUNE,</span>
                        </figure>
                        <div className="blog-box-content">
                            <h3><a href="#">Selling a House in Riverside California while moving out of State</a></h3>
                            <p>We know how stressful selling a house in Riverside, California can be while trying to
                                relocate...</p>
                            <a href="#" className="cmn-btn" tabindex="0">learn more<span><i
                                        className="fa-solid fa-arrow-right-long"></i></span></a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 blog-col">
                    <div className="blog-box">
                        <figure>
                            <img src={blogImg2} alt="" />
                            <span className="date-wrap">15th JUNE,</span>
                        </figure>
                        <div className="blog-box-content">
                            <h3><a href="#">Selling a House in Riverside California while moving out of State</a></h3>
                            <p>We know how stressful selling a house in Riverside, California can be while trying to
                                relocate...</p>
                            <a href="#" className="cmn-btn" tabindex="0">learn more<span><i
                                        className="fa-solid fa-arrow-right-long"></i></span></a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 blog-col">
                    <div className="blog-box">
                        <figure>
                            <img src={blogImg3} alt="" />
                            <span className="date-wrap">15th JUNE,</span>
                        </figure>
                        <div className="blog-box-content">
                            <h3><a href="#">Selling a House in Riverside California while moving out of State</a></h3>
                            <p>We know how stressful selling a house in Riverside, California can be while trying to
                                relocate...</p>
                            <a href="#" className="cmn-btn" tabindex="0">learn more<span><i
                                        className="fa-solid fa-arrow-right-long"></i></span></a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="blog-btn"><a href="#" className="cmn-btn">VIEW more <span><img src="images/banner-arrow.png"
                            alt="" /></span></a></div>
        </div>
    </div>

    </div>
  )
}

export default Blog