import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Download,
  Code2,
  Palette,
  Database,
  Smartphone,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Send,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "HelpConnect",
    category: "Application web",
    description:
      "Une plateforme web conçue pour faciliter la mise en relation et l'accès à un service d'entraide.",
    image:
      "https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=1000&q=85",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://fatimazahrabendaoud379-prog.github.io/helpconnect/",
  },
  {
    number: "02",
    title: "Pierre-Feuille-Ciseaux",
    category: "Jeu interactif",
    description:
      "Un jeu classique interactif permettant de jouer contre l'ordinateur et de suivre les résultats.",
    image:
      "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=1000&q=85",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://fatimazahrabendaoud379-prog.github.io/pierre-feuille-ciseaux/",
  },
  {
    number: "03",
    title: "Study Planner",
    category: "Application de productivité",
    description:
      "Une application pour organiser les révisions, planifier les tâches et mieux gérer son temps d'étude.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=85",
    technologies: ["React", "JavaScript", "CSS"],
    link: "https://fatimazahrabendaoud379-prog.github.io/study-planner-react-files/",
  },
  {
    number: "04",
    title: "Movie Finder",
    category: "Application web",
    description:
      "Une interface de recherche de films permettant de découvrir des informations sur différents films.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85",
    technologies: ["React", "JavaScript", "API"],
    link: "https://fatimazahrabendaoud379-prog.github.io/movie-finder/",
  },
  {
    number: "05",
    title: "Girls",
    category: "Site web",
    description:
      "Un projet web réalisé dans le cadre de mon apprentissage et de ma pratique du développement front-end.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://tamoussinewiam70-byte.github.io/Girls/",
  },
  {
    number: "06",
    title: "CareerHub",
    category: "Plateforme de recrutement",
    description:
      "Une plateforme web de recrutement permettant aux candidats de rechercher des offres d'emploi et de découvrir des entreprises.",
    image: import.meta.env.BASE_URL + "images/careerhub.png",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "React Router",
      "Lucide React"
    ],
    link: "https://fatimazahrabendaoud379-prog.github.io/CareerHub-1-/",
  },
];

const certificates = [
  {
    title: "Google Skills",
    organization: "Google",
    description: "Formation et apprentissage en ligne.",
    link: "https://www.skills.google/public_profiles/891691a6-395b-4c65-9bcc-46a9d4031cba",
  },
  {
    title: "Formation WPS",
    organization: "WPS Office",
    description: "Formation complémentaire.",
    link: "https://eu.wps.com/l/cbOakixCW9axQ167?sa=601.1074",
  },
  {
    title: "Formation Simplilearn",
    organization: "Simplilearn",
    description: "Apprentissage et développement des compétences.",
    link: "https://simpli-web.app.link/e/y8FDXtYer8b",
  },
  {
    title: "Formation Simplilearn",
    organization: "Simplilearn",
    description: "Formation en ligne.",
    link: "https://simpli-web.app.link/e/ubxjL4kcb7b",
  },
  {
    title: "Python",
    organization: "Kaggle",
    description: "Certification Python.",
    link: "https://www.kaggle.com/learn/certification/fatimazahrabendaoud/python",
  },
  {
    title: 'Free Power BI Course: From Beginner to Advanced',
    organization: 'Cursos Rentables',
    description: 'Certificate of Completion - Power BI',
    link: 'https://cursosrentables.com/verificar/AC2C53C8E7C2'
  },
  {
    title: 'SQL for Data Analysis',
    organization: 'Simplilearn',
    description: 'Certificate of Completion - SQL',
    link: 'https://simpli-web.app.link/e/TOQFqNzuO8b'
  }
];

const skillGroups = [
  {
    icon: Code2,
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
  },
  {
    icon: Database,
    title: "Backend",
    skills: ["PHP", "Laravel", "MySQL", "SQL", "API"],
  },
  {
    icon: Palette,
    title: "Outils & Design",
    skills: ["Figma", "Git", "GitHub", "VS Code"],
  },
  {
    icon: Smartphone,
    title: "Autres technologies",
    skills: ["Python", "Java", "C++", "Responsive Design"],
  },
];

const navigation = [
  ["Accueil", "#accueil"],
  ["À propos", "#apropos"],
  ["Compétences", "#competences"],
  ["Projets", "#projets"],
  ["Certificats", "#certificats"],
  ["Contact", "#contact"],
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a className="brand" href="#accueil">
        <span className="brand-mark">FZ</span>
        <span>Fatima Zahra.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Ouvrir le menu"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav nav-open" : "nav"}>
        {navigation.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <a className="header-button" href="#contact">
        Me contacter <ArrowUpRight size={16} />
      </a>
    </header>
  );
}

function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        :root {
          --wine: #642d43;
          --wine-dark: #3b1b2a;
          --mauve: #a77b91;
          --cream: #f8f4ef;
          --beige: #eee4d9;
          --ink: #30272b;
          --muted: #82767a;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          color: var(--ink);
        }
        a { color: inherit; text-decoration: none; }
        button { font: inherit; }

        .header {
          height: 82px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(248,244,239,.94);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid #e9dfd8;
          backdrop-filter: blur(15px);
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          font-size: 15px;
        }
        .brand-mark {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--wine);
          color: white;
          font-family: 'Playfair Display', serif;
        }
        .nav { display: flex; gap: 28px; }
        .nav a {
          font-size: 13px;
          color: #66585e;
          transition: .25s;
        }
        .nav a:hover { color: var(--wine); }
        .header-button, .button-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 20px;
          background: var(--wine);
          color: white;
          border-radius: 5px;
          font-size: 13px;
          transition: .3s;
        }
        .header-button:hover, .button-primary:hover {
          background: var(--wine-dark);
          transform: translateY(-3px);
        }
        .menu-toggle { display: none; background: none; border: 0; }

        .hero {
          min-height: 690px;
          padding: 95px 10%;
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          align-items: center;
          gap: 70px;
          overflow: hidden;
        }
        .eyebrow {
          color: var(--mauve);
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 22px;
        }
        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(43px, 6vw, 76px);
          line-height: 1.12;
          font-weight: 600;
          margin-bottom: 22px;
        }
        .hero h1 span { color: var(--wine); font-style: italic; }
        .hero-description {
          color: var(--muted);
          line-height: 1.9;
          max-width: 540px;
          font-size: 15px;
          margin-bottom: 30px;
        }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
        .button-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #cdbdc3;
          padding: 13px 20px;
          border-radius: 5px;
          font-size: 13px;
          transition: .3s;
        }
        .button-outline:hover { background: var(--beige); }
        .hero-socials { display: flex; gap: 18px; margin-top: 40px; }
        .hero-socials a { color: var(--muted); transition: .2s; }
        .hero-socials a:hover { color: var(--wine); transform: translateY(-3px); }
        .hero-visual { position: relative; display: flex; justify-content: center; }
        .photo-frame {
          width: min(100%, 370px);
          height: 465px;
          background: var(--beige);
          padding: 14px;
          position: relative;
          transform: rotate(2deg);
          box-shadow: 0 25px 70px #4c29301a;
        }
        .photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .photo-caption {
          position: absolute;
          bottom: -20px;
          left: -25px;
          background: white;
          padding: 16px 23px;
          box-shadow: 0 8px 30px #4c29301a;
          font-family: 'Playfair Display', serif;
          color: var(--wine);
        }

        .section { padding: 105px 10%; }
        .section-heading { margin-bottom: 48px; }
        .section-heading h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 47px);
          font-weight: 600;
          color: var(--wine-dark);
        }
        .section-heading p {
          color: var(--muted);
          margin-top: 12px;
          line-height: 1.8;
          max-width: 600px;
        }
        .about-section { background: white; }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
        }
        .about-text { color: var(--muted); line-height: 2; font-size: 15px; }
        .about-text p + p { margin-top: 17px; }
        .about-note {
          padding: 30px;
          background: var(--cream);
          border-left: 3px solid var(--wine);
          line-height: 1.8;
        }
        .about-note strong {
          display: block;
          color: var(--wine);
          font-family: 'Playfair Display', serif;
          font-size: 23px;
          margin-bottom: 10px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .skill-card {
          background: white;
          border: 1px solid #eee5df;
          padding: 27px 22px;
          transition: .3s;
        }
        .skill-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 15px 35px #4c293012;
        }
        .skill-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          color: var(--wine);
          background: var(--beige);
          margin-bottom: 20px;
        }
        .skill-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          margin-bottom: 17px;
        }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-tags span, .tech-tag {
          background: var(--cream);
          color: #75666d;
          padding: 7px 10px;
          font-size: 11px;
          border: 1px solid #eee5df;
        }

        .projects-section { background: white; }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }
        .project-card {
          background: var(--cream);
          border: 1px solid #eee5df;
          overflow: hidden;
          transition: .35s;
        }
        .project-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 40px #4c293015;
        }
        .project-image {
          height: 270px;
          overflow: hidden;
          position: relative;
          background: var(--beige);
        }
        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s;
        }
        .project-card:hover .project-image img { transform: scale(1.06); }
        .project-number {
          position: absolute;
          top: 17px;
          left: 17px;
          background: white;
          color: var(--wine);
          padding: 8px 12px;
          font-size: 11px;
        }
        .project-content { padding: 25px; }
        .project-category {
          color: var(--mauve);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 10px;
          font-weight: 700;
        }
        .project-content h3 {
          font-family: 'Playfair Display', serif;
          font-size: 27px;
          margin: 9px 0 12px;
        }
        .project-content p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.8;
          min-height: 48px;
        }
        .project-tech { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0; }
        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--wine);
          font-weight: 700;
          font-size: 12px;
        }
        .project-link:hover { gap: 14px; }

        .certificates-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .certificate-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          background: white;
          border: 1px solid #eee5df;
          padding: 25px;
          transition: .3s;
        }
        .certificate-card:hover { border-color: var(--mauve); transform: translateY(-4px); }
        .certificate-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          color: var(--wine);
          background: var(--beige);
        }
        .certificate-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 19px;
          margin-bottom: 6px;
        }
        .certificate-card p { color: var(--muted); font-size: 12px; line-height: 1.7; }
        .certificate-card a {
          color: var(--wine);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          margin-top: 12px;
        }

        .contact-section { background: var(--wine-dark); color: white; }
        .contact-section .eyebrow { color: #d3a9bd; }
        .contact-section .section-heading h2 { color: white; }
        .contact-section .section-heading p { color: #d4c4ca; }
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .contact-card {
          border: 1px solid #ffffff30;
          padding: 27px;
          transition: .3s;
        }
        .contact-card:hover { background: #ffffff12; transform: translateY(-5px); }
        .contact-card svg { color: #d3a9bd; margin-bottom: 18px; }
        .contact-card h3 { font-family: 'Playfair Display', serif; margin-bottom: 8px; }
        .contact-card p { color: #d4c4ca; font-size: 13px; overflow-wrap: anywhere; }
        .contact-card a { color: white; font-size: 13px; overflow-wrap: anywhere; }

        .footer {
          padding: 25px 10%;
          background: #29131e;
          color: #cdbdc3;
          display: flex;
          justify-content: space-between;
          gap: 20px;
          font-size: 12px;
        }
        .footer a { color: white; }

        @media (max-width: 950px) {
          .nav { gap: 14px; }
          .nav a { font-size: 11px; }
          .hero { padding: 75px 7%; gap: 35px; }
          .section { padding: 80px 7%; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 700px) {
          .header { height: 70px; padding: 0 5%; }
          .menu-toggle { display: block; color: var(--wine); cursor: pointer; }
          .nav {
            display: none;
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            padding: 25px;
            background: var(--cream);
            flex-direction: column;
            border-bottom: 1px solid var(--beige);
          }
          .nav.nav-open { display: flex; }
          .header-button { display: none; }
          .hero {
            grid-template-columns: 1fr;
            padding: 65px 7%;
            text-align: center;
          }
          .hero-description { margin-left: auto; margin-right: auto; }
          .hero-actions, .hero-socials { justify-content: center; }
          .hero-visual { margin-top: 20px; }
          .photo-frame { height: 390px; max-width: 310px; }
          .about-grid { grid-template-columns: 1fr; gap: 30px; }
          .projects-grid, .certificates-grid { grid-template-columns: 1fr; }
          .skills-grid { grid-template-columns: 1fr 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .section { padding: 70px 6%; }
          .footer { flex-direction: column; text-align: center; }
        }

        @media (max-width: 400px) {
          .skills-grid { grid-template-columns: 1fr; }
          .hero h1 { font-size: 42px; }
        }
      `}</style>

      <Header />

      <main>
        <section className="hero" id="accueil">
          <div className="hero-content">
            <p className="eyebrow">
              <Sparkles size={14} style={{ display: "inline" }} /> Portfolio
              personnel
            </p>

            <h1>
              Fatima Zahra
              <br />
              <span>Bendaoud.</span>
            </h1>

            <p className="hero-description">
              Étudiante en Développement Digital – Full Stack, passionnée par
              la création d'expériences web modernes, créatives et
              fonctionnelles.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#projets">
                Découvrir mes projets <ArrowUpRight size={17} />
              </a>
              <a className="button-outline" href="#contact">
                Me contacter <Mail size={16} />
              </a>
              <a
  className="button-outline"
  href={`${import.meta.env.BASE_URL}Blue%20and%20Gray%20Simple%20Professional%20CV%20Resume%20(5).pdf`}
  target="_blank"
rel="noopener noreferrer"
>
  Télécharger mon CV
</a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/fatimazahrabendaoud379-prog"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
              <a href="mailto:fatimazahraebendaoud33@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-frame">
              <img
                src={`${import.meta.env.BASE_URL}profile.jpeg`}
                alt="Portrait de Fatima Zahra Bendaoud"
                onError={(event) => {
                  event.currentTarget.style.opacity = "0";
                }}
              />
              <div className="photo-caption">Créativité & Développement</div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="apropos">
          <div className="section-heading">
            <p className="eyebrow">À propos de moi</p>
            <h2>Qui suis-je ?</h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <p>
                Je m'appelle Fatima Zahra Bendaoud. Je suis étudiante en
                deuxième année de Développement Digital – Full Stack à l'OFPPT,
                ISTA Roches Noires.
              </p>
              <p>
                Je m'intéresse particulièrement au développement web, à la
                création d'interfaces modernes et à la réalisation
                d'applications utiles et faciles à utiliser.
              </p>
              <p>
                À travers mes projets, je cherche à améliorer mes compétences,
                découvrir de nouvelles technologies et développer mon
                expérience pratique.
              </p>
            </div>

            <div className="about-note">
              <strong>Mon objectif</strong>
              Développer mes compétences en développement Full Stack et
              évoluer vers une carrière de Software Engineer.
            </div>
          </div>
        </section>

        <section className="section" id="competences">
          <div className="section-heading">
            <p className="eyebrow">Mon savoir-faire</p>
            <h2>Mes compétences</h2>
            <p>
              Les technologies et outils que j'utilise dans mon parcours
              d'apprentissage et mes projets.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div className="skill-card" key={group.title}>
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section projects-section" id="projets">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>Mes réalisations</h2>
            <p>
              Quelques projets réalisés pour mettre en pratique mes
              connaissances en développement web.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={`Illustration du projet ${project.title}`}
                    loading="lazy"
                  />
                  <span className="project-number">
                    {project.number} / 05
                  </span>
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span className="tech-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Voir le projet <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="certificats">
          <div className="section-heading">
            <p className="eyebrow">Mon apprentissage</p>
            <h2>Certifications</h2>
            <p>
              Quelques formations et certifications complémentaires suivies
              durant mon parcours.
            </p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <article className="certificate-card" key={index}>
                <div className="certificate-icon">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.organization}</p>
                  <p>{certificate.description}</p>
                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Voir la certification <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Restons en contact</p>
            <h2>Travaillons ensemble.</h2>
            <p>
              Vous souhaitez échanger avec moi à propos d'un projet, d'un
              stage ou d'une opportunité ? N'hésitez pas à me contacter.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <Mail size={24} />
              <h3>Email</h3>
              <a href="mailto:fatimazahraebendaoud33@gmail.com">
                fatimazahraebendaoud33@gmail.com
              </a>
            </div>

            <div className="contact-card">
              <Phone size={24} />
              <h3>Téléphone</h3>
              <a href="tel:+212657578869">+212 6 57 57 88 69</a>
            </div>

            <div className="contact-card">
              <MapPin size={24} />
              <h3>Localisation</h3>
              <p>Casablanca, Maroc</p>
            </div>
          </div>

          <div style={{ marginTop: 35 }}>
            <a
              className="button-primary"
              href="https://wa.me/212657578869"
              target="_blank"
              rel="noreferrer"
            >
              Me contacter sur WhatsApp <Send size={16} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Fatima Zahra Bendaoud. Tous droits réservés.</span>
        <a href="#accueil">Retour en haut ↑</a>
      </footer>
    </>
  );
}

export default App;
