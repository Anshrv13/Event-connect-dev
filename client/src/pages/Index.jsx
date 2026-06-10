import React from "react";
import { Link } from "react-router-dom"; 
import '../styles/IndexPage.css';
import Header from "../components/Header.jsx";

export default function IndexPage() {
    return (
        <div>
           <Header title="EventConnect" />

            <div className="container1">
                <h1>Efficient Manpower Solutions for Your Events</h1>
                <h2>
                    Find reliable and qualified staff to make your events a success.
                </h2>
                <button type="button" className="btn btn-dark">
                    Hire Now
                </button>
                <button type="button" className="btn btn-dark">
                    Find Work
                </button>
            </div>

            <div className="features animate-block">
                <div className="feature">
                    <i className="fa fa-search"></i>
                    <h3>Advanced Matching</h3>
                    <p>
                        Find the perfect candidates based on your specific requirements.
                    </p>
                </div>
                <div className="feature">
                    <i className="fa fa-users"></i>
                    <h3>Large Network</h3>
                    <p>
                        Access a wide pool of talented and experienced event professionals.
                    </p>
                </div>
                <div className="feature">
                    <i className="fa fa-handshake"></i>
                    <h3>Easy to Use</h3>
                    <p>
                        Simple and intuitive platform for both event managers and workers.
                    </p>
                </div>
            </div>

            <div className="ongoing-services">
                <div className="container2 animate-block">
                    <h2>Your Event, Our Expertise</h2>
                    <p>Our Ongoing Services</p>
                    <div className="service-cards">
                        <div className="service-card service-card-img" style={{ backgroundImage: "url('/images/music-festival.jpg')" }}>
                            <h3>Music Festival</h3>
                        </div>
                        <div className="service-card service-card-img" style={{ backgroundImage: "url('/images/tech-conference.jpg')" }}>
                            <h3>Tech Conference</h3>
                        </div>
                        <div className="service-card service-card-img" style={{ backgroundImage: "url('/images/Food-and-Wine.jpg')" }}>
                            <h3>Food And Wine</h3>
                        </div>
                    </div>
                </div>
            </div>

            <section className="how-it-works">
                <div className="container3">
                    <h1 className="animate-block">How It Works</h1>
                    <div className="steps">
                        <div className="step animate-blockX">
                            <div className="icon">
                                <i className="fa fa-search"></i>
                            </div>
                            <p>Browse Our Skilled Professionals</p>
                        </div>
                        <div className="arrow">→</div>
                        <div className="step animate-blockX">
                            <div className="icon">
                                <i className="fa fa-paperclip"></i>
                            </div>
                            <p>Submit Your Staffing Requirements</p>
                        </div>
                        <div className="arrow">→</div>
                        <div className="step animate-blockX">
                            <div className="icon">
                                <i className="fa fa-calendar-days"></i>
                            </div>
                            <p>Relax and let us handle the staffing hassle for your event.</p>
                        </div>
                        <div className="arrow">→</div>
                        <div className="step animate-blockX">
                            <div className="icon">
                                <i className="fa fa-handshake"></i>
                            </div>
                            <p>Experience Seamless Event Staffing</p>
                        </div>
                    </div>
                </div>
            </section>

            <p id="testimonial">Happy Clients Speak</p>
            <div className="testimonials-container">
                <div className="testimonial animate-block">
                    <div className="stars">★★★★★</div>
                    <h3>Amazing Service!</h3>
                    <p>
                        The team provided by EventConnect was exceptional. Their
                        professionalism and dedication made our event a huge success.
                    </p>
                    <div className="author">John Doe, Event Manager</div>
                </div>
                <div className="testimonial animate-block">
                    <div className="stars">★★★★★</div>
                    <h3>Highly Recommended</h3>
                    <p>
                        I was impressed by the quality of staff provided by EventConnect.
                        They were well-trained and efficient.
                    </p>
                    <div className="author">Sarah Smith, Wedding Planner</div>
                </div>
                <div className="testimonial animate-block">
                    <div className="stars">★★★★★</div>
                    <h3>Exceptional Service</h3>
                    <p>
                        EventConnect exceeded our expectations. The staff members were
                        courteous and skilled, contributing to a flawless event.
                    </p>
                    <div className="author">Michael Johnson, Conference Organizer</div>
                </div>
                <div className="testimonial animate-block">
                    <div className="stars">★★★★★</div>
                    <h3>Professional Team</h3>
                    <p>
                        The team at EventConnect was professional and adaptable. Their
                        contribution to our event was invaluable.
                    </p>
                    <div className="author">Emily Brown, Festival Coordinator</div>
                </div>
            </div>

            <section className="why-choose">
                <div className="image-container">
                    <img src="/images/why-choose-us.jpg" alt="" />
                </div>
                <div className="content animate-block">
                    <h2>Why Choose Us</h2>
                    <div className="benefits">
                        <div className="benefit">
                            <h3><i className="fa fa-star"></i> Skilled Professionals</h3>
                            <p>We handpick skilled professionals to ensure the success of your event.</p>
                        </div>
                        <div className="benefit">
                            <h3><i className="fa fa-star"></i> Flexible Staffing Options</h3>
                            <p>Get access to flexible staffing options, including on-demand and long-term solutions.</p>
                        </div>
                        <div className="benefit">
                            <h3><i className="fa fa-star"></i> Dedicated Support</h3>
                            <p>Our team provides dedicated support, making your event staffing experience hassle-free.</p>
                        </div>
                        <div className="benefit">
                            <h3><i className="fa fa-star"></i> Quality Assurance</h3>
                            <p>We prioritize quality and reliability to deliver an exceptional event staffing experience.</p>
                        </div>
                    </div>
                    <a href="/" className="discover-button">
                        Discover Our Team
                    </a>
                </div>
            </section>
        </div>
    );
}
