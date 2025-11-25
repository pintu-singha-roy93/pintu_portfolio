import React from 'react'
import './Header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faWhatsapp, faXTwitter, faYelp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";







const Header = () => {

    const [click, setClick] = React.useState(false);

    const handleClick = () => setClick(!click);
    const Close = () => setClick(false);

    return (
        <div>


            <header className="main-head">
                <div className="top-header">
                    <div className="container">
                        <div className="top-header-sec">
                            <div className="top-left">
                                <Link className='top-left-link' to="tel:8367807213"><span><FontAwesomeIcon icon={faPhone} /> </span>(+91) 8367807213</Link>
                                <Link className='top-left-link' to="mailto:pintusingharoy@gmail.com"><span><FontAwesomeIcon icon={faEnvelope} /></span>pintusingharoy@gmail.com</Link>
                            </div>
                            <div className="top-right">
                                <ul className="social-link">
                                    <li><Link to="/"><FontAwesomeIcon icon={faFacebook} /></Link></li>
                                    <li><Link to="/"><FontAwesomeIcon icon={faXTwitter} /></Link></li>
                                    <li><Link to="/"><FontAwesomeIcon icon={faYelp} /></Link></li>
                                    <li><Link to="/"><FontAwesomeIcon icon={faWhatsapp} /></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

<div className="bottom-header">
  <div className='container'>
    <nav className="navbar navbar-expand-lg" onClick={e => e.stopPropagation()}>
      <div className="nav-container">
      <Link to="/" className="navbar-brand">Pintu creation</Link>
      <div className={click ? "main-container" : ""}  onClick={()=>Close()} />
        <ul className={click ? "nav-menu active" : "nav-menu navbar-nav ms-auto"}>
          <li className="nav-item">
            <NavLink
              exact
              to="/"
              activeClassName="active"
              className="nav-links"
              onClick={click ? handleClick : null}
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              exact
              to="/about"
              activeClassName="active"
              className="nav-links"
              onClick={click ? handleClick : null}
            >
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              exact
              to="/blog"
              activeClassName="active"
              className="nav-links"
              onClick={click ? handleClick : null}
            >
              Blog
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              exact
              to="/contact"
              activeClassName="active"
              className="nav-links"
             onClick={click ? handleClick : null}
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
        <div className="hire-btn">
                                    <Link to="#" className="cmn-btn">Hire Me</Link>
                                </div>
        <div className="nav-icon" onClick={handleClick}>
        <button className="navbar-toggler navbar-toggler-main" type="button" data-bs-toggle="collapse"
                                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                                aria-expanded="false" aria-label="Toggle navigation">
                                <span className={click ? "stick active" : "stick"} onClick={()=>Close()}></span>
                            </button>
        </div>
      </div>
    </nav>
  </ div>
</div>



                {/* <div className="bottom-header">
                    <div className="container">
                        <nav className="navbar navbar-expand-lg">
                            <Link to="/" className="navbar-brand">Pintu creation</Link>
                            <button className="navbar-toggler navbar-toggler-main" type="button" data-bs-toggle="collapse"
                                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                                aria-expanded="false" aria-label="Toggle navigation">
                                <span className="stick"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                <button className="navbar-toggler navbar-toggler-main" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                                    aria-expanded="false" aria-label="Toggle navigation" onClick={handleClick}>

                                    <span className="stick"></span>
                                </button>
                                <ul className={click ? "nav-menu active" : "nav-menu navbar-nav ms-auto" }>
                                    <li className="current-menu-item"><NavLink to="/">Home</NavLink></li>
                                    <li><NavLink to="/about">About Us</NavLink></li>
                                    <li><NavLink to="/service">Service</NavLink></li>
                                    <li><NavLink to="/works">Works</NavLink></li>
                                    <li><NavLink to="/testimonial">Testimonial </NavLink></li>
                                    <li><NavLink to="/blog">Blog</NavLink></li>
                                    <li><NavLink to="/contact">Contact</NavLink></li>

                                </ul>
                                <div className="hire-btn">
                                    <Link to="#" className="cmn-btn">Hire Me</Link>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>

                <button className="navbar-toggler" id="navoverlay" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                    aria-label="Toggle navigation"></button> */}

            </header>


        </div>
    )
}

export default Header