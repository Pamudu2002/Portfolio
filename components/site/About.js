import { useEffect, useRef } from "react";
import Icon, { iconLabels } from "../Icon";
import { Reveal, prefersStill } from "./motion";

const STORY =
  "I started as a developer three years ago. Since then I’ve built full-stack apps, led university projects and run events for thousands of students.";

// "Software Engineer - WIWIS AI" → main text and a smaller second line.
const split = (title) => {
  const at = title.lastIndexOf(" - ");
  return at > 0 ? [title.slice(0, at), title.slice(at + 3)] : [title, ""];
};

const List = ({ items, label }) => (
  <ul className="list" aria-label={label}>
    {items.map((item) => {
      const [main, sub] = split(item.title);
      return (
        <li key={item.id}>
          <span>
            {main}
            {sub && <small>{sub}</small>}
          </span>
          <span>{item.stage}</span>
        </li>
      );
    })}
  </ul>
);

// The story lights up word by word as it scrolls through the screen.
function Story() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const words = [...el.children];
    const light = () => {
      const box = el.getBoundingClientRect();
      const progress = (innerHeight * 0.85 - box.top) / (box.height + innerHeight * 0.35);
      words.forEach((word, i) => word.classList.toggle("lit", prefersStill() || i / words.length < progress));
    };
    light();
    addEventListener("scroll", light, { passive: true });
    return () => removeEventListener("scroll", light);
  }, []);
  return (
    <p className="say" ref={ref}>
      {STORY.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  );
}

export default function About({ services, skills, experience, awards, certifications, personalInfo }) {
  return (
    <section className="band" id="about" style={{ borderTop: "1px solid var(--line)" }}>
      <p className="mono label">
        <i />
        About
      </p>
      <Story />

      {services.length > 0 && (
        <ul className="does" aria-label="What I do">
          {services.map((service) => (
            <Reveal as="li" key={service.id}>
              <Icon name={service.icon} />
              <h4>{service.title}</h4>
              <p className="soft">{service.description}</p>
            </Reveal>
          ))}
        </ul>
      )}

      <div className="cols">
        <div>
          {experience.length > 0 && (
            <Reveal>
              <h3>Experience</h3>
              <List items={experience} label="Experience" />
            </Reveal>
          )}
          {personalInfo.length > 0 && (
            <Reveal className="more">
              <h3>Background</h3>
              <List items={personalInfo} label="Background" />
            </Reveal>
          )}
        </div>
        <div>
          {skills.length > 0 && (
            <Reveal>
              <h3>Skills</h3>
              {skills.map((group) => (
                <div key={group.id}>
                  <h4>{group.title}</h4>
                  <ul className="chips">
                    {group.icons.map((name) => (
                      <li key={name}>
                        <Icon name={name} />
                        {iconLabels[name] || name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Reveal>
          )}
          {awards.length > 0 && (
            <Reveal className="more">
              <h3>Awards</h3>
              <List items={awards} label="Awards" />
            </Reveal>
          )}
          {certifications.length > 0 && (
            <Reveal className="more">
              <h3>Certifications</h3>
              <List items={certifications} label="Certifications" />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

// The moving strip of skill names under the hero.
export function SkillStrip({ skills }) {
  const names = [...new Set(skills.flatMap((group) => group.icons))].filter(
    (name) => iconLabels[name] && !["FaProjectDiagram", "RiTeamFill", "MdOutlineManageAccounts"].includes(name)
  );
  if (!names.length) return null;
  const items = names.map((name) => (
    <li key={name}>
      <Icon name={name} />
      {iconLabels[name]}
    </li>
  ));
  return (
    <div className="strip" aria-label="Skills">
      <div className="track">
        <ul>{items}</ul>
        <ul aria-hidden="true">{items}</ul>
      </div>
    </div>
  );
}
