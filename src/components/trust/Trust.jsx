import React from 'react';
import './Trust.css';
import TrustSlider from '../trustslider/TrustSlider';


const Trust = () => {
  return (
    <div>
            <section className="trust">
        <div className="container">
            <div className="row">
                <div className="col-lg-4">
                    <div className="trust-content">
                        <p>The trust on <br />my work !!</p>
                    </div>
                </div>
                <div className="col-lg-8">
                    <div className="fesf">
                        <div className="customer-logos slider">
                            <TrustSlider />
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>


    </div>
  )
}

export default Trust