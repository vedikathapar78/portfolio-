import { useState, useEffect, useRef } from "react";


const tabs = ["Education", "Professional Skills", "Experience", "Interview"];

const educationData = [
    {
    period: "2025-2026",
    title: "Diploma In Web Development",
    subtitle: "CCDM and Myapedeveloper",
    rating: "4.30/5",
    description:
      "Completed a Diploma in Web Development, building practical expertise in full-stack development and strengthening my transition into the IT industry",
    },
  {
    period: "2022-2025",
    title: "Bachelor of Commerce",
    subtitle: "Indera Gandhi National Open University",
    rating: "4.30/5",
    description:
      "Pursued B.Com to understand business and financial fundamentals, while actively building a career in web development driven by a strong interest in the IT field.",
  },
  {
    period: "2021-2022",
    title: "12th Class",
    subtitle: "Rosary Sr Sec School",
    rating: "4.70/5",
    description:
      "Completed 12th (Commerce) with Informatics Practices (IP), gaining foundational knowledge in business, accounting, and computer applications.",
  },
];

const experienceData = [
  {
    period: "2025",
    title: "Intern",
    subtitle: "CCDM",
    rating: "4.80/5",
    description:
      "Interned at CCDM during my Diploma in Web Development, where I worked on practical projects and enhanced my development skills.",
  },
  
];

const skillsData = [
  { label: "HTML / CSS", percent: 90 },
  { label: "JavaScript", percent: 85 },
  { label: "React / Vue", percent: 80 },
  { label: "Node.js", percent: 70 },
  { label: "UI/UX Design", percent: 75 },
];

const interviewData = [
    {
        question: "What technologies do you work with?",
        answer:
          "I work primarily with the MERN stack, including MongoDB, Express.js, React, and Node.js. I also have strong knowledge of HTML, CSS, JavaScript, and modern front-end practices.",
      },
      {
        question: "Why do you want to work in this company?",
        answer:
          "I am impressed by your company's innovative approach and focus on technology. I believe this environment will help me grow while allowing me to contribute effectively with my skills.",
      },
      {
        question: "What is your biggest weakness?",
        answer:
          "I sometimes focus too much on details, but I am learning to balance quality with efficiency to meet deadlines effectively.",
      },
      {
        question: "Tell me about a project you worked on.",
        answer:
          "I have worked on multiple real-world projects during my internship, where I developed responsive web applications and implemented both front-end and back-end functionalities.",
      },
      {
        question: "How do you handle tight deadlines?",
        answer:
          "I prioritize tasks, break them into smaller goals, and stay focused. I also communicate effectively with my team to ensure timely delivery.",
      },
      {
        question: "Are you a team player?",
        answer:
          "Yes, I enjoy working in teams. During my internships, I collaborated with other developers, shared ideas, and contributed to completing projects efficiently.",
      },
      {
        question: "Why should we hire you?",
        answer:
          "I have a strong foundation in web development, hands-on experience with live projects, and a willingness to learn and adapt quickly, making me a valuable addition to your team.",
      },
      {
        question: "What are your career goals?",
        answer:
          "My goal is to become a skilled full-stack developer, continuously improve my technical expertise, and contribute to building impactful applications.",
      },
      {
        question: "What do you know about our company?",
        answer:
          "I understand that your company focuses on delivering quality solutions and innovation. I admire your work culture and commitment to growth and technology.",
      },
      {
        question: "Do you have any questions for us?",
        answer:
          "Yes, I would like to know more about the team structure, the technologies used, and the growth opportunities within the company.",
      }
];

function TimelineCard({ item }) {
  return (
    <div className="timeline-item">
      <div className="timeline-dot" />
      <div className="card">
        <div className="card-header">
          <div>
            <p className="card-period">{item.period}</p>
            <h3 className="card-title">{item.title}</h3>
            <p className="card-subtitle">{item.subtitle}</p>
          </div>
          <span className="rating-badge">{item.rating}</span>
        </div>
        <hr className="card-divider" />
        <p className="card-desc">{item.description}</p>
      </div>
    </div>
  );
}

function SkillBar({ label, percent, delay = 0 }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-label-row">
        <span className="skill-label">{label}</span>
        <span className={`skill-percent${animated ? " skill-percent--visible" : ""}`}>
          {percent}%
        </span>
      </div>
      <div className="skill-track">
        <div
          className={`skill-fill${animated ? " skill-fill--animate" : ""}`}
          style={{ "--skill-width": `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default function ResumeTimeline() {
  const [activeTab, setActiveTab] = useState("Education");

  return (
    <div className="resume-wrapper">
      {/* Tab Bar */}
      <div className="tab-bar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`tab-btn${activeTab === tab ? " active" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="resume-content">
        {/* Education Tab */}
        {activeTab === "Education" && (
          <div className="resume-gridd">
            <div>
              <p className="section-period">{educationData[0].period}</p>
              <h2 className="section-title">Education Quality</h2>
              <div className="timeline">
                {educationData.map((item, i) => (
                  <TimelineCard key={i} item={item} />
                ))}
              </div>
            </div>
        
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === "Experience" && (
          <div className="resume-grid">
            <div>
              <p className="section-period">2025</p>
              <h2 className="section-title">Work History</h2>
              <div className="timeline">
                {experienceData.map((item, i) => (
                  <TimelineCard key={i} item={item} />
                ))}
              </div>
            </div>
            <div>
              <p className="section-period">2026 Present</p>
              <h2 className="section-title">Recent Roles</h2>
              <div className="timeline">
                {[
                  {
                    period: "2025-2026",
                    title: "Intern As Fullstack Developer",
                    subtitle: "Myapedeveloper",
                    rating: "4.85/5",
                    description:
                      "Interned at My Ape Developer, gaining hands-on experience in full-stack web development (MERN stack) and contributing to real-world projects..",
                  },
                 
                ].map((item, i) => (
                  <TimelineCard key={i} item={item} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Professional Skills Tab */}
        {activeTab === "Professional Skills" && (
          <div className="resume-grid">
            <div>
              <p className="section-period">Core Skills</p>
              <h2 className="section-title">Technical Expertise</h2>
              <div className="skill-bars">
                {skillsData.map((s, i) => (
                  <SkillBar key={i} {...s} delay={i * 150} />
                ))}
              </div>
            </div>
            <div>
              <p className="section-period">Soft Skills</p>
              <h2 className="section-title">Personal Strengths</h2>
              <div className="skill-bars">
                {[
                  { label: "Communication", percent: 92 },
                  { label: "Teamwork", percent: 88 },
                  { label: "Leadership", percent: 78 },
                  { label: "Problem Solving", percent: 95 },
                  { label: "Time Management", percent: 82 },
                ].map((s, i) => (
                  <SkillBar key={i} {...s} delay={i * 150} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Interview Tab */}
        {activeTab === "Interview" && (
          <div className="interview-grid">
            {interviewData.map((item, i) => (
              <div key={i} className="interview-card">
                <div className="interview-q">Q: {item.question}</div>
                <div className="interview-a">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}