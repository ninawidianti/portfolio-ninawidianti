// Hero.jsx
import React from "react";
import ninaFoto from "../assets/nina.jpg"; // ganti sesuai lokasi foto kamu

function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="hero-content">
                <h3>Welcome to my new</h3>
                <h1>
                    <span>Portfolio Website</span>
                </h1>
                <p>
                    Halo, saya <strong>Nina Widianti</strong> — seorang Software Developer & UI/UX Designer.
                    Di sini saya membagikan proyek, dan karya saya. Yuk jelajahi!
                </p>
                <div className="hero-buttons">
                    <a
                        href="https://drive.google.com/file/d/1elCymK7F27ePv6Ooo-vetLkGJWbdDVsc/view?usp=drive_link"
                        className="btn-primary"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        📄 Lihat CV
                    </a>



                    <a href="#projects" className="btn-secondary">
                        🚀 Lihat Projek
                    </a>
                </div>
            </div>
            <div className="hero-img-wrapper">
                <img src={ninaFoto} alt="Nina Widianti" className="hero-img" />
                <div className="glow"></div>
            </div>
        </section>
    );
}

export default Hero;
