
import React, { useEffect, useState } from "react";
import "./Slider.css";
import { motion } from "framer-motion";
import { BarChart3, Database, LineChart, Mail } from "lucide-react";
import SALE from "../src/assets/tech1.mp4"
import logo from "../src/assets/logo.svg"
import down from "../src/assets/down.png"
import slide1 from "../src/assets/Four.png"
import slide2 from "../src/assets/Three.png"
import slide3 from "../src/assets/Two.png"
import slide4 from "../src/assets/One.png"
import build from "../src/assets/build.png"
import ghu from "../src/assets/ghu.png"

import { Typewriter } from "react-simple-typewriter";


// import slide1 from "../src/assets/1.JPG";
// import slide2 from "../src/assets/2.JPG";
// import slide3 from "../src/assets/3.JPG";
// import slide4 from "../src/assets/4.JPG";


export default function App() {
  // Styles
  const containerStyle = { fontFamily: 'Arial, sans-serif', scrollBehavior: 'smooth' };
  const headerStyle = {
    position: 'fixed',
    width: '100%',
    background: "#fff",
    color: 'black',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    zIndex: 50,
  };
  const sectionStyle = { padding: '80px 20px', textAlign: 'center' };
  const cardGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' };
  const cardStyle = { borderRadius: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '20px', textAlign: 'center', backgroundColor: 'white' };
  const buttonStyle = { borderRadius: '20px', fontSize: '1rem', padding: '10px 20px', cursor: 'pointer', border: 'none', backgroundColor: '#4f46e5', color: 'white' };

  const slides = [slide1, slide2, slide3, slide4];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px' }}>
         <a href="/" style={{cursor: "pointer"}}> <img src={logo} width={200} /></a>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <a href="#about" style={{ color: "#000000", textDecoration: 'none' }}>Services</a>
            <a href="#services" style={{ color: "#000000", textDecoration: 'none' }}>Solutions</a>
            <a href="#projects" style={{ color: "#000000", textDecoration: 'none' }}>Technologies</a>
            <a href="#contact" style={{ color: "#000000", textDecoration: 'none' }}>Industries</a>
            <a href="#contact" style={{ color: "#000000", textDecoration: 'none' }}>Hub</a>
            <a href="#contact" style={{ color: "#000000", textDecoration: 'none' }}>Spot</a>
          </nav>
          <button style={{ cursor: "pointer", background: "#2334eb", color: "#fff", width: "160px", border: "0px", height: "50px", borderRadius: "30px", fontSize: "15px", padding: "20" }}>Contact Us</button>
        </div>
      </header>

      {/* Hero Section with Video Background */}
      <section style={{ background: "black", position: 'relative', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        {/* Video Background */}
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: -1,
          }}
        >
          <source src={SALE} type="video/mp4" />
          Your browser does not support the video tag.
        </video> */}

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ textAlign: 'left', color: 'white', paddingLeft: "100px", zIndex: 1, display: "flex", flexDirection: "1 column", paddingRight: "150px" }}
        >
          <div style={{borderRadius: "50px", height: "50px",width: "170px", background: "black", color: "#fff", position: "absolute", top: "32%", left: "66%"}}>Exigo Tech</div>
          <div style={{ width: "50%", paddingLeft: "-150px" }}>
            <h2 style={{ fontSize: '4.5rem', paddingTop: "50px", textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
              TECHNOLOGY
            </h2>
            <h2 style={{ fontSize: '8rem', marginTop: "-100px", fontWeight: "bold", textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
              MADE
            </h2>
            <h2 style={{ fontSize: '7rem', color: "#5e3ede", marginTop: "-150px", fontWeight: "bold", textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
              SIMPLE
            </h2>
            <p style={{ fontSize: '1.125rem', marginTop: '-80px', textAlign: "left", color: "#9c9c9c", textShadow: '1px 1px 5px rgba(0,0,0,0.5)' }}>
              Exigo Tech enables businesses to unlock the power of technology to drive business growth.
            </p>
            <div style={{}}>
              <div>
                <a
                  href="#projects"
                  style={{ color: "#fff", fontSize: "20px", fontWeight: "bold", textDecoration: 'none', display: 'inline-block' }}
                >
                  Discover
                </a>
              </div>
              <div>
                <img src={down} width={60} />
              </div>
            </div>
          </div>
          <div style={{ width: "50%", }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              style={{

                marginTop: "120px",
                marginLeft: "120px",
                width: '80%',
                height: '80%',

                zIndex: -1,
              }}
            >
              <source src={SALE} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>
      </section>
      <section>
        <div className="slider">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === current ? "active" : ""}`}
              style={{ backgroundImage: `url(${slide})` }}
            />
          ))}


        </div>
      </section>
      <section style={{
        backgroundImage: `url(${build})`, backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        minHeight: "80vh",
        display: "flex",

        alignItems: "center",
        overflow: "hidden"
      }}>

        <div style={{ padding: "40px", background: "#ffffff", width: "550px", borderRadius: "20px", height: "300px", marginTop: "20px", marginLeft: "155px" }}>
         <h1 style={{fontSize: "70px", marginTop: "5px", marginBottom: "-5px" }}>
          <span style={{color: "#293af0"}}>
          WE{" "}</span>
          <span>
            <Typewriter
              words={["Deliver", "Build", "Connect"]}
              loop={true}
              cursor
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
          </h1>
          <h1 style={{ fontSize: "40px", fontWeight: "lighter" }}>Bringing businesses & technology together to drive impactful change</h1>
        </div>

      </section>
        <section style={{
        backgroundImage: `url(${ghu})`, backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        minHeight: "90vh",
        display: "flex",

        alignItems: "center",
        overflow: "hidden"
      }}>

      

      </section>

      {/* About Section */}
      <section id="about" style={{ ...sectionStyle, backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>About Me</h3>
          <p style={{ color: '#4b5563', fontSize: '1.125rem' }}>
            I am a professional Data Analyst specializing in Excel Reporting, Power BI Dashboards, Data Cleaning, and KPI Performance Analysis. I help businesses make smarter decisions through clear and interactive reports.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ ...sectionStyle, background: 'linear-gradient(to right, #f3e8ff, #ede9fe)' }}>
        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '40px' }}>Services</h3>
        <div style={cardGrid}>
          {/* Excel Reporting */}
          <div style={cardStyle}>
            <BarChart3 style={{ margin: '0 auto', marginBottom: '10px' }} size={40} />
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '10px' }}>Excel Reporting</h4>
            <p style={{ color: '#4b5563' }}>Automated reports and structured data analysis.</p>
          </div>

          {/* Power BI Dashboards */}
          <div style={cardStyle}>
            <LineChart style={{ margin: '0 auto', marginBottom: '10px' }} size={40} />
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '10px' }}>Power BI Dashboards</h4>
            <p style={{ color: '#4b5563' }}>Interactive dashboards with meaningful KPIs.</p>
          </div>

          {/* Data Cleaning */}
          <div style={cardStyle}>
            <Database style={{ margin: '0 auto', marginBottom: '10px' }} size={40} />
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '10px' }}>Data Cleaning</h4>
            <p style={{ color: '#4b5563' }}>Organizing and transforming raw data for accuracy.</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ ...sectionStyle, backgroundColor: '#ffffff' }}>
        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '40px' }}>Projects</h3>
        <div style={cardGrid}>
          <div style={cardStyle}>
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '10px' }}>Sales Analysis Dashboard</h4>
            <p style={{ color: '#4b5563' }}>Comprehensive sales performance tracking with growth insights.</p>
          </div>
          <div style={cardStyle}>
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '10px' }}>Damage Record Dashboard</h4>
            <p style={{ color: '#4b5563' }}>Loss monitoring and operational performance tracking.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ ...sectionStyle, background: 'linear-gradient(to right, #4f46e5, #8b5cf6, #ec4899)', color: 'white' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }} style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>Let’s Work Together</h3>
          <p style={{ marginBottom: '20px' }}>Ready to turn your data into business growth? Contact me today.</p>

          {/* Contact Me button opens Gmail */}
          <a
            href="mailto:alfalahdatasolutions@gmail.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              borderRadius: '20px',
              fontSize: '1rem',
              padding: '10px 20px',
              cursor: 'pointer',
              border: 'none',
              backgroundColor: '#4f46e5',
              color: 'white',
              textDecoration: 'none',
            }}
          >
            <Mail style={{ marginRight: '8px' }} /> Contact Me
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '20px', backgroundColor: '#111827', color: 'white', textAlign: 'center' }}>
        <p>© 2026 Data Analyst Portfolio. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
