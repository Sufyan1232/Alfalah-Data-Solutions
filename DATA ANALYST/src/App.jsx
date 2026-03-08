
// src/Portfolio.js
import React from "react";
import { motion } from "framer-motion";
import { BarChart3, Database, LineChart, Mail } from "lucide-react";
import SALE from "../src/assets/SALE.mp4"

export default function App() {
  // Styles
  const containerStyle = { fontFamily: 'Arial, sans-serif', scrollBehavior: 'smooth' };
  const headerStyle = {
    position: 'fixed',
    width: '100%',
    background: 'linear-gradient(to right, #4f46e5, #8b5cf6, #ec4899)',
    color: 'white',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    zIndex: 50,
  };
  const sectionStyle = { padding: '80px 20px', textAlign: 'center' };
  const cardGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' };
  const cardStyle = { borderRadius: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '20px', textAlign: 'center', backgroundColor: 'white' };
  const buttonStyle = { borderRadius: '20px', fontSize: '1rem', padding: '10px 20px', cursor: 'pointer', border: 'none', backgroundColor: '#4f46e5', color: 'white' };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px' }}>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>AL-FALAH DATA SOLUTIONS</h1>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <a href="#about" style={{ color: 'white', textDecoration: 'none' }}>About</a>
            <a href="#services" style={{ color: 'white', textDecoration: 'none' }}>Services</a>
            <a href="#projects" style={{ color: 'white', textDecoration: 'none' }}>Projects</a>
            <a href="#contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section with Video Background */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: '80px', overflow: 'hidden' }}>
        {/* Video Background */}
        <video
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
        </video>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ textAlign: 'center', color: 'white', zIndex: 1 }}
        >
          <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '20px', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
            Turning Data Into Insights
          </h2>
          <p style={{ fontSize: '1.125rem', marginBottom: '20px', textShadow: '1px 1px 5px rgba(0,0,0,0.5)' }}>
            Professional Excel & Power BI Dashboards for Business Growth
          </p>
          <a
            href="#projects"
            style={{ ...buttonStyle, textDecoration: 'none', display: 'inline-block' }}
          >
            View My Work
          </a>
        </motion.div>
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
