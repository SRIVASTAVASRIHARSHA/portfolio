import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";

const github = "https://github.com/SRIVASTAVASRIHARSHA";
const projects = [
  [
    "DebrisNet",
    "Orbital mechanics",
    "I wanted to see what a close approach looks like. DebrisNet turns orbital elements into 3D paths so you can follow two objects as they pass each other.",
    "Three.js · Python · SGP4",
    "DEBRISNET",
  ],
  [
    "Relay",
    "India AI Open",
    "A missed delivery starts a conversation. Customers can explain what went wrong in their language, confirm a change and see how the delivery system responded.",
    "Conversational AI · JavaScript",
    "IndiaAIopen",
  ],
  [
    "Incident Response",
    "Reinforcement learning",
    "An AI agent takes the on-call shift. It has a limited time to trace a simulated outage through a network of services and identify the cause.",
    "OpenEnv · Python",
    "IR-ENV",
  ],
  [
    "AgentGate 2.0",
    "AI safety",
    "Our team built a prototype that pauses risky coding-agent actions until a human approves the specific request on a separate phone.",
    "TypeScript · WebAuthn · MCP",
    "AGENTGATE_2.0",
  ],
  [
    "Quantum Classifier",
    "Quantum computing",
    "An experiment comparing quantum and classical classification, with implementations in Python and C.",
    "Python · C",
    "quantum-classifier",
  ],
  [
    "SmartFactoryEnv",
    "Robotics simulation",
    "A simulated robotic arm sorts objects on a conveyor. The environment scores each decision so a learning agent can practise a full pick-and-place cycle.",
    "OpenEnv · State machines",
    "AWS_hackathon_project",
  ],
  [
    "ORB Shell",
    "Operating systems",
    "Building a Unix-style shell in 14 days taught me what happens between pressing Enter and getting the prompt back, from creating processes to connecting pipes.",
    "C · POSIX",
    "ORB",
  ],
  [
    "N-Queens",
    "Machine learning",
    "Can a random forest help a solver decide where to place the next queen? I ranked the moves while keeping every legal branch available to the search.",
    "Python · Streamlit",
    "RF_DAA_NQUEENS",
  ],
  [
    "DriveEase",
    "Web development",
    "A car rental interface for comparing vehicles, narrowing down options and trying a demo booking.",
    "Next.js · TypeScript",
    "VeloRent",
  ],
  [
    "Geethanjali",
    "Product design",
    "A mobile-first school website organised around the questions parents ask before applying, from admissions to getting in touch.",
    "Next.js · Tailwind",
    "https://geethanjali.vercel.app",
  ],
];
export default function App() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 145]);
  return (
    <main>
      <header id="home">
        <motion.div className="sky" style={{ y: reduced ? 0 : y }} />
        <div className="dust" aria-hidden>
          {Array.from({ length: 54 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 100) + "%",
                top: ((i * 71) % 90) + "%",
                animationDelay: -i * 0.63 + "s",
              }}
            />
          ))}
        </div>
        <nav>
          <a className="brand" href="#home">
            <svg width="48" height="42" viewBox="0 0 52 44" aria-hidden>
              <ellipse
                cx="26"
                cy="22"
                rx="26"
                ry="8"
                transform="rotate(-30 26 22)"
                fill="none"
                stroke="currentColor"
              />
              <path
                fill="currentColor"
                d="M26 0Q27 21 43 22Q27 23 26 44Q25 23 9 22Q25 21 26 0"
              />
            </svg>
            SHG
          </a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="outline" href="#contact">
            Contact ↗
          </a>
        </nav>
        <motion.div
          className="intro"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <small>Software engineer &nbsp; / &nbsp; India</small>
          <h1>Sri Harsha</h1>
          <p>
            I build AI agents and orbital simulations.
            <br />
            One day, I want to see Earth from orbit.
          </p>
          <a className="cta" href="#work">
            Explore my work <span>↓</span>
          </a>
        </motion.div>
      </header>
      <section id="work">
        <small>01 &nbsp; / &nbsp; Portfolio</small>
        <h2>Selected work</h2>
        {projects.map(([name, kind, story, stack, url], i) => (
          <motion.details
            key={name}
            open={i === 0}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <summary>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {name}
              <b>{kind}</b>
            </summary>
            <article>
              <p>{story}</p>
              {stack}
              <br />
              <a href={url.startsWith("https") ? url : github + "/" + url}>
                {url.startsWith("https") ? "Visit site" : "View code"} ↗
              </a>{" "}
              {name === "Relay" && (
                <a href="https://relay-ndr-rescue-mkfu.onrender.com/">
                  Try Relay ↗
                </a>
              )}
            </article>
          </motion.details>
        ))}
      </section>
      <section id="about">
        <small>02 &nbsp; / &nbsp; About me</small>
        <h2>Beyond Earth</h2>
        <p>
          I’m Sri Vastava Sri Harsha Gampa. I study computer science and
          engineering at SRM University–AP, where my CGPA is 9.08/10. I’ve
          participated in <strong>30+ hackathons</strong>.
        </p>
        <p>
          My favourite part of <em>Guardians of the Galaxy</em> is the idea that
          you could climb aboard a ship with your friends and head somewhere
          none of you has ever been.
        </p>
        <p>
          I want to make that journey myself. For now, I can take a few lines of
          satellite data and watch a piece of debris circle Earth on my screen.
          That’s why DebrisNet is the first project here.
        </p>
      </section>
      <footer id="contact">
        <small>03 &nbsp; / &nbsp; Contact</small>
        <h2>Let’s talk.</h2>
        <a href="mailto:sri.vastava.sri.harsha@gmail.com">Email ↗</a>
        <a href={github}>GitHub ↗</a>
        <a href="https://www.linkedin.com/in/sri-vastava-sri-harsha-gampa-830b64382/">
          LinkedIn ↗
        </a>
        <a href="#home">Top ↑</a>
      </footer>
    </main>
  );
}
