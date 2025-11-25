import React, { useState } from "react";
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-regular-svg-icons';
import { faFacebook, faWhatsapp, faXTwitter, faYelp } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    location: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validate form
  const validate = () => {
    let tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) tempErrors.lastName = "Last name is required";
    if (!formData.email.trim()) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "Enter a valid email address";
    if (!formData.service) tempErrors.service = "Please select a service";
    if (!formData.location.trim()) tempErrors.location = "Location is required";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";
    return tempErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    setSubmitError("");
    setResponseData(null);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        setIsSubmitting(true);
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error("Failed to submit");
        }
        const data = await response.json();
        setResponseData(data);
        setSubmitted(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          service: "",
          location: "",
          message: "",
        });
      } catch (error) {
        setResponseData(null);
        setSubmitError("Something went wrong. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };



    return (
        <div>
            <footer>
                <div className="footer-top">
                    <div className="container">
                        <div className="row justify-content-center align-items-center">
                            <div className="col-lg-6 col-sm-6 col-md-6">
                                <div className="section-tittle">
                                    <span className="subTittleTxt">Let's Talk Now
                                        <hr /><span>04</span>
                                    </span>
                                    <h2 className="htwo text-start">do you have a project in your mind</h2>
                                </div>
                                <span className="foot-service">service</span>
                                <ul className="foot-list">
                                    <li><span><FontAwesomeIcon icon={faCheckCircle} /> </span>web design</li>
                                    <li><span><FontAwesomeIcon icon={faCheckCircle} /></span>ui/ux designer</li>
                                    <li><span><FontAwesomeIcon icon={faCheckCircle} /></span>graphic designer</li>
                                    <li><span><FontAwesomeIcon icon={faCheckCircle} /></span>app devolopment</li>
                                    <li><span><FontAwesomeIcon icon={faCheckCircle} /></span>photography</li>
                                    <li><span><FontAwesomeIcon icon={faCheckCircle} /></span>digital marketing</li>
                                </ul>
                                <span className="foot-service m-0">follow on</span>
                                <ul className="social-link">
                                    <li><a href="#"><FontAwesomeIcon icon={faFacebook} /></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faXTwitter} /></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faYelp} /></a></li>
                                    <li><a href="#"><FontAwesomeIcon icon={faWhatsapp} /></a></li>
                                </ul>
                            </div>
                            <div className="col-lg-6 col-sm-6 col-md-6">
                                <div className="banner_form">
                                    <form className="contFrm" onSubmit={handleSubmit}>
                                        <div className="row">
                                            {/* First Name */}
                                            <div className="col-sm-6 contact-col">
                                            <input
                                                type="text"
                                                name="firstName"
                                                placeholder="First name"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                            />
                                            {errors.firstName && <p className="error-msg">{errors.firstName}</p>}
                                            </div>

                                            {/* Last Name */}
                                            <div className="col-sm-6 contact-col">
                                            <input
                                                type="text"
                                                name="lastName"
                                                placeholder="Last name"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                            />
                                            {errors.lastName && <p className="error-msg">{errors.lastName}</p>}
                                            </div>

                                            {/* Email */}
                                            <div className="col-sm-12 contact-col">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Please enter your email"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                            {errors.email && <p className="error-msg">{errors.email}</p>}
                                            </div>

                                            {/* Service */}
                                            <div className="col-sm-12 contact-col">
                                            <select
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Service</option>
                                                <option value="web design">Web Design</option>
                                                <option value="app development">App Development</option>
                                                <option value="seo">SEO</option>
                                            </select>
                                            {errors.service && <p className="error-msg">{errors.service}</p>}
                                            </div>

                                            {/* Location */}
                                            <div className="col-sm-12 contact-col">
                                            <input
                                                type="text"
                                                name="location"
                                                placeholder="Where is your company located?"
                                                value={formData.location}
                                                onChange={handleChange}
                                            />
                                            {errors.location && <p className="error-msg">{errors.location}</p>}
                                            </div>

                                            {/* Message */}
                                            <div className="col-12 contact-col">
                                            <textarea
                                                name="message"
                                                placeholder="Your message"
                                                value={formData.message}
                                                onChange={handleChange}
                                            ></textarea>
                                            {errors.message && <p className="error-msg">{errors.message}</p>}
                                            </div>

                                            {/* Submit Button */}
                                            <div className="col-12">
                                            <div className="submit-form-btn text-center">
                                                <input
                                                type="submit"
                                                value={isSubmitting ? "Submitting..." : "Submit"}
                                                className="cmn-btn border-0"
                                                disabled={isSubmitting}
                                                />
                                            </div>
                                            </div>

                                            {submitError && (
                                            <div className="col-12 text-center">
                                                <p className="error-msg">{submitError}</p>
                                            </div>
                                            )}

                                            {submitted && (
                                            <div className="col-12 text-center">
                                                <p className="success-msg">Form submitted successfully ✅</p>
                                            </div>
                                            )}

                                            {responseData && (
                                            <div className="col-12">
                                                <pre className="response-data text-white">{JSON.stringify(responseData, null, 2)}</pre>
                                            </div>
                                            )}
                                        </div>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>ALL Copyright By 2024 <a href="#">Pintu Creation</a></p>
                </div>
            </footer>


        </div>
    )
}

export default Footer