import "./App.css";
import React from "react";

const headlineOptions = [
  {
    title: "From insight to impact in research & higher education.",
    subtitle:
      "Boutique advisory helping universities, funders and public bodies make better, faster, fairer decisions.",
  },
  {
    title: "Policy, data & governance for the ERI ecosystem.",
    subtitle:
      "Independent consulting led by Omar Ballester, PhD—turning evidence into strategy you can act on.",
  },
  {
    title: "Strategy that stands up to scrutiny.",
    subtitle:
      "Clear analysis, board-ready recommendations, and facilitation for complex research policy questions.",
  },
];

const services = [
  {
    title: "Strategic Policy & Governance",
    desc: "Design and stress-test funding and governance models; align strategy with mission, mandates, and constraints.",
  },
  {
    title: "Evaluation & Impact",
    desc: "Plan and execute evaluations (ex-ante/ex-post), theory-of-change, KPIs, and impact narratives that withstand review.",
  },
  {
    title: "Data & Analytics",
    desc: "From data agreements to dashboards: curate, model, and interpret datasets to inform decisions—not just reports.",
  },
  {
    title: "Research Funding & ERI Advisory",
    desc: "Comparative policy analysis, scheme (re)design, early-career pathways, diversity & inclusion, and system benchmarking.",
  },
  {
    title: "AI & Digital in the Public Sector",
    desc: "Pragmatic frameworks for AI governance, risk, and adoption—tailored to public institutions and higher education.",
  },
  {
    title: "Workshops & Facilitation",
    desc: "Board/committee retreats, stakeholder convenings, and executive briefings—designed to drive alignment and action.",
  },
];

export default function App() {
  // Pick Option B as default—easy to swap below
  const headline = headlineOptions[1];

  return (
    <div className="container">
      <header>
        <h1>{headline.title}</h1>
        <p className="subtitle">{headline.subtitle}</p>
      </header>

      <section className="services">
        <h2>Services</h2>
        <ul>
          {services.map((svc) => (
            <li key={svc.title}>
              <strong>{svc.title}</strong>
              <span> – {svc.desc}</span>
            </li>
          ))}
        </ul>
        <p className="engagement">
          <em>
            Engagement modes: diagnostic sprints, retained advisory, project delivery, or on-call second opinion.
          </em>
        </p>
      </section>

      <section className="bio">
        <h2>About Omar</h2>
        <p>
          <strong>Omar Ballester, PhD</strong>
          <br />
          I’m a policy and institutional research advisor with 10+ years across Switzerland’s ERI landscape. I’ve advised EPFL’s President’s Office on strategy, governance diagnostics, socio-economic impact, and data partnerships, and I teach at EHL on computational thinking and leading with AI. My PhD (EPFL) focused on the economics of science and research funding; further training in public governance (ETH Zürich) grounds my work in Swiss federal and cantonal contexts. I combine quantitative and qualitative methods to produce clear, board-ready recommendations.
        </p>
        <ul className="bio-details">
          <li>
            <strong>Languages:</strong> EN / FR / DE (operational) / ES / CA
          </li>
          <li>
            <strong>Based in:</strong> Lausanne; working across Switzerland and Europe
          </li>
        </ul>
      </section>

      <section className="contact">
        <h2>Let’s get in touch</h2>
        <p>
          Ready to talk through a challenge or scope a small sprint?
          <br />
          <strong>Email:</strong>{" "}
          <a href="mailto:hello@yourdomain.ch">hello@yourdomain.ch</a>
          <br />
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect with Omar
          </a>
          <br />
          Prefer a quick chat?{" "}
          <a href="https://calendly.com/yourcalendly/intro-call" target="_blank" rel="noopener noreferrer">
            Book a 20-minute intro call
          </a>
        </p>
      </section>
    </div>
  );
}