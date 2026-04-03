import React from 'react'
import Frag from './assets/imgsrc/frag.png'
import School from './assets/imgsrc/school.png'
import Rs from './assets/imgsrc/rs.png'
import Medi from './assets/imgsrc/medi.png'

const frontendProjects = [
  {
    num: "01 — E-commerce",
    href: "https://fragrancexo.com/",
    title: "fragrancexo.com",
    desc: "Developed a modern fragrance e-commerce website, FragranceXO, using WordPress. The site features organized perfume categories, a clean and responsive user interface, and optimized product pages to provide a smooth and engaging online shopping experience for fragrance lovers.",
    tech: ["WordPress", "WooCommerce", "Responsive UI"],
    bgClass: "bg-fragrance",
    reverse: false,
    img: Frag,
  },
  {
    num: "02 — Healthcare",
    href: "https://rsskinandhairclinic.com/",
    title: "rsskinandhairclinic.com",
    desc: "Developed the website for RS Skin & Hair Clinic using PHP, MySQL, HTML, CSS, and JavaScript. The site presents dermatology and hair treatment services with a clean layout, structured service pages, and an appointment-focused design to help patients easily explore treatments and contact the clinic online.",
    tech: ["PHP", "MySQL", "JavaScript", "CSS"],
    bgClass: "bg-skin",
    reverse: true,
    img: Rs,
  },
  {
    num: "03 — Healthcare",
    href: "https://meducare.in/",
    title: "meducare.in",
    desc: "Developed the Meducare healthcare platform using PHP, MySQL, HTML, CSS, and JavaScript. The website showcases smart medication management solutions, including cloud-based monitoring and pill reminder systems, with a structured layout and user-friendly interface to help patients and caregivers track medication adherence effectively.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    bgClass: "bg-meducare",
    reverse: false,
    img: Medi,
  },
];

function ProjectCard({ project }) {
  const { num, href, title, desc, tech, bgClass, reverse, img } = project;

  return (
    <div className={`port-card ${reverse ? "reverse" : ""}`}>
      <div className={`port-card-img ${bgClass}`}>
        <img src={img} alt={title} />
      </div>
      <div className="port-card-body">
        <div className="port-card-num">{num}</div>
        <a className="port-card-title" href={href} target="_blank" rel="noreferrer">
          {title} <span className="port-arr">→</span>
        </a>
        <p className="port-card-desc">{desc}</p>
        <div className="port-card-tech">
          {tech.map((t) => (
            <span key={t} className="port-chip">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const Portfolio = () => {
  return (
    <div className="port">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@400;500&display=swap');

        .port { font-family: 'DM Sans', sans-serif; padding: 2rem; max-width: 1000px; margin: 0 auto; }
        .port h3 { text-align: center; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: #888; margin-bottom: 0.5rem; font-weight: 400; }
        .port h1 { font-family: 'Playfair Display', serif; font-size: 42px; font-weight: 600; text-align: center; margin: 0 0 0.25rem; color: #111; }
        .port h2 { text-align: center; font-size: 13px; display: inline-block; padding: 4px 14px; border-radius: 99px; border: 1px solid #ddd; color: #888; font-weight: 400; width: 100%; box-sizing: border-box; }

        .port-projects { display: flex; flex-direction: column; gap: 2rem; margin-top: 2.5rem; }

        .port-card {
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
        .port-card:hover {
          transform: translateY(-10px) scale(1.015);
          box-shadow: 0 24px 60px rgba(0,0,0,0.13), 0 4px 16px rgba(0,0,0,0.07);
          border-color: #bbb;
        }
        .port-card.reverse { direction: rtl; }
        .port-card.reverse > * { direction: ltr; }

        .port-card-img {
          position: relative;
          min-height: 280px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .port-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .port-card:hover .port-card-img img { transform: scale(1.06); }

        .bg-fragrance { background: linear-gradient(135deg, #1a0a14, #4a1a2e, #2d0f20); }
        .bg-skin      { background: linear-gradient(135deg, #0a1628, #1a2d4a, #0f1e35); }
        .bg-meducare  { background: linear-gradient(135deg, #0a1a10, #0f3d20, #071510); }

        .port-card-body { padding: 2.5rem 2rem; display: flex; flex-direction: column; justify-content: center; gap: 1rem; }
        .port-card-num { font-size: 11px; color: #aaa; letter-spacing: 0.12em; text-transform: uppercase; }
        .port-card-title { font-size: 13px; font-weight: 500; color: #2563eb; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: gap 0.2s ease; }
        .port-card-title:hover { gap: 10px; }
        .port-arr { font-size: 15px; transition: transform 0.2s ease; display: inline-block; }
        .port-card-title:hover .port-arr { transform: translateX(3px); }
        .port-card-desc { font-size: 14px; line-height: 1.75; color: #555; margin: 0; }
        .port-card-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 0.5rem; }
        .port-chip { font-size: 11px; padding: 3px 10px; border-radius: 99px; border: 1px solid #e0e0e0; color: #666; background: #f8f8f8; }

        .port-view-more { display: flex; justify-content: center; margin-top: 2rem; }
        .port-view-more button { padding: 10px 28px; border-radius: 99px; border: 1px solid #ddd; background: #fff; color: #444; font-size: 13px; font-family: 'DM Sans', sans-serif; cursor: pointer; transition: all 0.2s ease; }
        .port-view-more button:hover { background: #111; color: #fff; border-color: #111; }
      `}</style>

      <h3>Visit my portfolio and keep your feedback</h3>
      <h1>My Portfolio</h1>
      <h2>Frontend</h2>

      <div className="port-projects">
        {frontendProjects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      <div className="port-view-more">
        <button>View More</button>
      </div>
    </div>
  );
}

export default Portfolio;