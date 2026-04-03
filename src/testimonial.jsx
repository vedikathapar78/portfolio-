import React from "react";


const testimonials = [
  {
    name: "Vinod Daggar",
    role: "Owner, FragranceXO",
    initials: "SR",
    text: "Vedika built our fragrance store from scratch and it looks absolutely stunning. The product pages load fast, the design is clean, and our sales have gone up since launch. Highly professional throughout.",
    featured: false,
  },
  {
    name: "Dr. Gunjan Aggarwal",
    role: "Director, RS Skin & Hair Clinic",
    initials: "RK",
    text: "Our clinic's website needed to be both professional and approachable. Vedika nailed it — the layout, the appointment flow, everything works beautifully. Patients actually compliment us on the website now!",
    featured: true,
  },
  {
    name: "Ankit Sahu",
    role: "Product Lead, Meducare.in",
    initials: "AM",
    text: "The medication tracking platform Vedika built is a game changer for us. The backend is rock solid, the UI is intuitive, and our users can now manage their health plans without confusion.",
    featured: false,
  },
  {
    name: "Harsh Choudhary",
    role: "Marketing Manager, Rastra News24",
    initials: "PJ",
    text: "Vedika's attention to detail is exceptional. She understood our brand instantly and delivered a landing page that converts really well. Communication was always clear and on-time delivery was perfect.",
    featured: false,
  },
  {
    name: "Radha kholia",
    role: "Director, IHR",
    initials: "VB",
    text: "We needed a full e-commerce revamp quickly. Vedika handled everything — product listings, payment integration, mobile responsiveness. The result exceeded our expectations at every step.",
    featured: false,
  },
  {
    name: "Saurab Mundal",
    role: "Founder, m/s works",
    initials: "NS",
    text: "Working with Vedika felt like having a tech co-founder. She asks the right questions, thinks about the user experience, and writes code that actually scales. Would work with her again without hesitation.",
    featured: false,
  },
];

const stats = [
  { num: "50+", label: "Happy Clients" },
  { num: "100%", label: "Satisfaction Rate" },
  { num: "30+", label: "Projects Delivered" },
  { num: "5★", label: "Average Rating" },
];

const StarRating = () => (
  <div className="testimonial-stars">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="testimonial-star" />
    ))}
  </div>
);

const Avatar = ({ initials }) => (
  <div className="testimonial-avatar">{initials}</div>
);

const TestimonialCard = ({ name, role, initials, text, featured }) => (
  <div className={`testimonial-card ${featured ? "featured" : ""}`}>
    {featured && <div className="testimonial-badge">⭐ Top Review</div>}
    <span className="testimonial-quote">"</span>
    <StarRating />
    <p className="testimonial-text">{text}</p>
    <div className="testimonial-divider" />
    <div className="testimonial-author">
      <Avatar initials={initials} />
      <div>
        <p className="testimonial-name">{name}</p>
        <p className="testimonial-role">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <p className="testimonials-label">What clients say</p>
      <h2 className="testimonials-heading">
        Client <span>Testimonials</span>
      </h2>
      <div className="testimonials-underline" />

      <div className="testimonials-grid">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>

      <button className="testimonials-btn">Get In Touch</button>

      <div className="testimonials-stats">
        {stats.map((s, i) => (
          <div key={i}>
            <span className="testimonials-stat-num">{s.num}</span>
            <span className="testimonials-stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;