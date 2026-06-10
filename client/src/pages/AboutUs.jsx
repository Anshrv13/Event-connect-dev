import React from "react";
import "../styles/AboutUs.css";
import Header from "../components/Header";

export default function AboutUs() {
    return (
        <>
            <Header title="EventConnect" />
            <div className="responsive-container-block big-container">
                <div className="responsive-container-block container">
                    <div className="responsive-container-block">
                        <div className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-6 wk-ipadp-12 img-one">
                            <img
                                alt="golden-lines.png"
                                className="image-block bg-image"
                                src="https://workik-widget-assets.s3.amazonaws.com/widget-assets/images/golden%20lines.png"
                            />
                        </div>
                        <div className="responsive-cell-block wk-tab-12 wk-mobile-12 wk-desk-6 wk-ipadp-12 content-one">
                            <p className="text-blk section-head">About Our Website.</p>
                            <p className="text-blk section-text">
                                At EventConnect, we're passionate about connecting exceptional
                                event professionals with the opportunities they deserve. Born
                                from the realization that event managers often face challenges
                                in finding reliable and skilled manpower, and that talented
                                individuals seek flexible and rewarding event work, we created a
                                platform that bridges this gap.
                            </p>
                            <p className="text-blk section-text">
                                Our mission is to streamline the event staffing process,
                                providing a seamless experience for both parties. We're
                                dedicated to building a community where event managers can
                                effortlessly find the perfect team for their events, and where
                                professionals can discover fulfilling work that matches their
                                skills and aspirations. We believe in fostering strong
                                connections, ensuring every event is a success, and empowering
                                our users to achieve their goals.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
