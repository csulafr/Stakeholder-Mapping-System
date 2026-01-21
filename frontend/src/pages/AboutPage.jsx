import React from 'react';
import './AboutPage.css';
import dev1 from '../assets/dev1.jpg';
import dev2 from '../assets/dev2.jpg';
import dev3 from '../assets/dev3.jpg';
import dev4 from '../assets/dev4.jpg';
import dev5 from '../assets/dev5.jpg';

const developers = [
  { name: 'Farah Nasywa', role: 'Front-end Developer', image: dev1 },
  { name: 'Siska Auliani', role: 'Front-end Developer', image: dev2 },
  { name: 'Cut Sula Fathia Rahma', role: 'Data Management', image: dev3 },
  { name: 'Fathiya Namira Fardhi', role: 'Back-End Developer', image: dev4 },
  { name: 'Iwani Khairina', role: 'UI/UX Designer', image: dev5 },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="intro-section">
        <div className="intro-left-shape" />
        <div className="intro-content">
          <h1><span>Empowering Stakeholder</span><br />Collaboration in the Oil and Gas Sector</h1>
          <p>
            Aplikasi ini dikembangkan sebagai inisiatif strategis untuk memperkuat sinergi dan komunikasi antara BPMA dan 5 Kontraktor Kontrak Kerja Sama (KKKS) dalam pengelolaan sektor hulu migas di Aceh.
          </p>
          <p>
            Kami memahami bahwa keberhasilan pengelolaan migas tidak hanya bergantung pada aspek teknis, tetapi juga pada kolaborasi yang transparan, responsif, dan berkelanjutan antar pemangku kepentingan.
          </p>
          <div className="buttons">
            <button>Visi</button>
            <button>Misi</button>
            <button>Our Goals</button>
          </div>
          <p className="goal-desc">
            Mewujudkan kolaborasi yang terpadu dan transparan antara BPMA dan 5 KKKS dalam pengelolaan sektor migas secara efektif dan berkelanjutan.
          </p>
        </div>
      </section>

<div className="divider-banner">
  <div className="divider-content">
    <div className="divider-track">
      <span className="divider-text">Meet our Team</span>
      <span className="divider-text">Meet our Team</span>
      <span className="divider-text">Meet our Team</span>
      <span className="divider-text">Meet our Team</span>
      <span className="divider-text">Meet our Team</span>
      <span className="divider-text">Meet our Team</span>
    </div>
  </div>
</div>



      <section className="team-section">
        <h2>TEAM <span>DEVELOPERS</span></h2>
        <div className="team-carousel">
          <div className="carousel-track">
            {[...developers, ...developers].map((dev, i) => (
              <div className="team-card" key={i}>
                <img src={dev.image} alt={dev.name} />
                <h3>{dev.name}</h3>
                <p>{dev.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
