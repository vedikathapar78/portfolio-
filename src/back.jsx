import React from 'react'
import Rsb from './assets/imgsrc/rsb.png'
import School from './assets/imgsrc/school.png'
import Spsb from './assets/imgsrc/Spsb.png'
import Medib from './assets/imgsrc/medib.png'

const backendProjects = [
  {
    num: "01 — Backend",
    href: "https://rsskinandhairclinic.com/admin-panel/",
    title: "rsskinandhairclinic.com/admin-panel",
    desc: "Developed the backend admin panel for the R.S. Skin and Hair Clinic website using PHP and MySQL. The backend enables secure login, easy content management, and smooth handling of services and appointments. Built with clean code structure and optimized database queries for reliable performance.",
    tech: ["PHP", "MySQL", "Admin Panel", "Secure Login"],
    bgClass: "bg-rsb",
    reverse: false,
    img: Rsb,
  },
  {
    num: "02 — Full Stack",
    href: "https://rsskinandhairclinic.com/",
    title: "rsskinandhairclinic.com",
    desc: "Developed the website for RS Skin & Hair Clinic using PHP, MySQL, HTML, CSS, and JavaScript. The site presents dermatology and hair treatment services with a clean layout, structured service pages, and an appointment-focused design to help patients easily explore treatments and contact the clinic online.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    bgClass: "bg-spsb",
    reverse: true,
    img: Spsb,
  },
  {
    num: "03 — Backend",
    href: "https://www.meducare.in/admin-panel/",
    title: "meducare.in/admin-panel",
    desc: "Developed the backend admin panel for the Meducare website using PHP and MySQL, designed to manage services, bookings, and website content efficiently. Includes secure authentication, dynamic data handling, and a user-friendly dashboard ensuring smooth performance and easy control over medical service operations.",
    tech: ["PHP", "MySQL", "Authentication", "Dashboard"],
    bgClass: "bg-medib",
    reverse: false,
    img: Medib,
  },
];

function ProjectCard({ project }) {
  const { num, href, title, desc, tech, bgClass, reverse, img } = project;

  return (
    <div className={`back-card ${reverse ? "reverse" : ""}`}>
      <div className={`back-card-img ${bgClass}`}>
        <img src={img} alt={title} />
        <div className="back-card-overlay" />
      </div>
      <div className="back-card-body">
        <div className="back-card-num">{num}</div>
        <a className="back-card-title" href={href} target="_blank" rel="noreferrer">
          {title} <span className="back-arr">→</span>
        </a>
        <p className="back-card-desc">{desc}</p>
        <div className="back-card-tech">
          {tech.map((t) => (
            <span key={t} className="back-chip">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const Back = () => {
  return (
    <div className="back">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@400;500&display=swap');

        .back { font-family: 'DM Sans', sans-serif; padding: 2rem; max-width: 1000px; margin: 0 auto; }

        .back h2 { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 600; text-align: center; margin: 0 0 2.5rem; color: #111; }

        .back-projects { display: flex; flex-direction: column; gap: 2rem; }

        .back-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-radius: 20px;
          border: 1px solid #e5e5e5;
          background: #fff;
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1),
                      box-shadow 0.35s cubic-bezier(0.23, 1, 0.32, 1),
                      border-color 0.35s ease;
          cursor: default;
        }
        .back-card:hover {
          transform: translateY(-10px) scale(1.015);
          box-shadow: 0 24px 60px rgba(0,0,0,0.13), 0 4px 16px rgba(0,0,0,0.07);
          border-color: #bbb;
        }
        .back-card.reverse { direction: rtl; }
        .back-card.reverse > * { direction: ltr; }

        .back-card-img {
          position: relative;
          min-height: 280px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .back-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .back-card:hover .back-card-img img { transform: scale(1.06); }

        .back-card-overlay {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }
        .back-card:hover .back-card-overlay { opacity: 1; }

        .bg-rsb   { background: linear-gradient(135deg, #0d0d0d, #1a1a2e, #0f0f1a); }
        .bg-spsb  { background: linear-gradient(135deg, #1a0a28, #3d1a5e, #200f35); }
        .bg-medib { background: linear-gradient(135deg, #0a1a10, #0f3d20, #071510); }

        .bg-rsb   .back-card-overlay { background: linear-gradient(135deg, rgba(13,13,13,0.6), rgba(26,26,46,0.5)); }
        .bg-spsb  .back-card-overlay { background: linear-gradient(135deg, rgba(26,10,40,0.6), rgba(61,26,94,0.5)); }
        .bg-medib .back-card-overlay { background: linear-gradient(135deg, rgba(10,26,16,0.6), rgba(15,61,32,0.5)); }

        .back-card-body {
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1rem;
          transition: background 0.35s ease;
        }
        .back-card:has(.bg-rsb):hover   .back-card-body { background: #f4f4f9; }
        .back-card:has(.bg-spsb):hover  .back-card-body { background: #f9f4ff; }
        .back-card:has(.bg-medib):hover .back-card-body { background: #f4fdf7; }

        .back-card-num { font-size: 11px; color: #aaa; letter-spacing: 0.12em; text-transform: uppercase; }
        .back-card-title { font-size: 13px; font-weight: 500; color: #2563eb; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: gap 0.2s ease; }
        .back-card-title:hover { gap: 10px; }
        .back-arr { font-size: 15px; transition: transform 0.2s ease; display: inline-block; }
        .back-card-title:hover .back-arr { transform: translateX(3px); }
        .back-card-desc { font-size: 14px; line-height: 1.75; color: #555; margin: 0; }
        .back-card-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 0.5rem; }
        .back-chip { font-size: 11px; padding: 3px 10px; border-radius: 99px; border: 1px solid #e0e0e0; color: #666; background: #f8f8f8; }

        .back-view-more { display: flex; justify-content: center; margin-top: 2rem; }
        .back-view-more button { padding: 10px 28px; border-radius: 99px; border: 1px solid #ddd; background: #fff; color: #444; font-size: 13px; font-family: 'DM Sans', sans-serif; cursor: pointer; transition: all 0.2s ease; }
        .back-view-more button:hover { background: #111; color: #fff; border-color: #111; }
      `}</style>

      <h2>Backend</h2>

      <div className="back-projects">
        {backendProjects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      <div className="back-view-more">
        <button>View More</button>
      </div>
    </div>
  );
}

export default Back;