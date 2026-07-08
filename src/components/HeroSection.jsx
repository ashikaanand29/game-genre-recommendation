import { useInView } from "../hooks/useInView";
import { useParallax } from "../hooks/useParallax";
import { LAYOUT } from "../lib/layout";
import { ASSETS } from "../lib/assets";
import ScrapbookIcon from "./ScrapbookIcon";
import TypewriterText from "./TypewriterText";

const ICONS = ["cat", "duck", "controller", "sword", "mushroom", "bird", "bear", "cloud", "cursor1"];

export default function HeroSection() {
  const [viewRef, inView] = useInView(0.4);
  const [parallaxRef, progress] = useParallax();

  return (
    <section
      className="panel sec1"
      ref={(el) => {
        viewRef.current = el;
        parallaxRef.current = el;
      }}
    >
      <div className="parallax-layer" style={{ transform: `translateY(${progress * -26}px)` }}>
        {ICONS.map((name, i) => (
          <ScrapbookIcon
            key={name}
            name={name}
            box={LAYOUT.sec1[name]}
            src={ASSETS[name]}
            active={inView}
            index={i}
          />
        ))}
      </div>
      <TypewriterText
        box={LAYOUT.sec1.text_heythere}
        active={inView}
        delay={0.5}
        steps={12}
        duration={1}
        className="hey-there-text"
      >
        HEY THERE!
      </TypewriterText>
      <div className="scroll-hint">scroll ↓</div>
    </section>
  );
}
