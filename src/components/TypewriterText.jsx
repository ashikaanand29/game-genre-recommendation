import { boxStyle } from "../lib/layout";

// Reveals real text left-to-right in blocky steps (Nintendo-style typewriter),
// now that headers are live HTML text instead of cropped images.
export default function TypewriterText({
  box,
  active,
  delay = 0,
  steps = 18,
  duration = 1.1,
  className = "",
  style = {},
  children,
}) {
  const wrapStyle = {
    ...boxStyle(box),
    "--tw-delay": `${delay}s`,
    "--tw-steps": steps,
    "--tw-dur": `${duration}s`,
    ...style,
  };
  return (
    <div className={`tw-text-wrap ${active ? "tw-play" : ""} ${className}`} style={wrapStyle}>
      {children}
    </div>
  );
}
