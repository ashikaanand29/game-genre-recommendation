import { useInView } from "../hooks/useInView";
import { useParallax } from "../hooks/useParallax";
import { LAYOUT } from "../lib/layout";
import { ASSETS } from "../lib/assets";
import ScrapbookIcon from "./ScrapbookIcon";
import TypewriterText from "./TypewriterText";

const ICONS = ["headphones", "handheld", "alien", "joystick", "pinkconsole"];
const LINES = [
  { key: "text_line1", text: "wanna play" },
  { key: "text_line2", text: "games but" },
  { key: "text_line3", text: "cant find" },
  { key: "text_line4", text: "what you" },
  { key: "text_line5", text: "might like?" },
];

export default function WantSection() {
  const [viewRef, inView] = useInView(0.35);
  const [parallaxRef, progress] = useParallax();

  return (
    <section
      className="panel sec2"
      ref={(el) => {
        viewRef.current = el;
        parallaxRef.current = el;
      }}
    >
      <div className="parallax-layer" style={{ transform: `translateY(${progress * 30}px)` }}>
        {ICONS.map((name, i) => (
          <ScrapbookIcon
            key={name}
            name={name}
            box={LAYOUT.sec2[name]}
            src={ASSETS[name]}
            active={inView}
            index={i}
          />
        ))}
      </div>
      {LINES.map(({ key, text }, i) => (
        <TypewriterText
          key={key}
          box={LAYOUT.sec2[key]}
          active={inView}
          delay={0.15 * i}
          steps={14}
          duration={0.8}
          className="want-line-text"
        >
          {text}
        </TypewriterText>
      ))}
    </section>
  );
}
