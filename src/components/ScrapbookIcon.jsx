import { boxStyle } from "../lib/layout";

// Random-ish but deterministic starting rotation/offset per icon, so the
// "scrapbook toss" entrance looks varied instead of every piece flying in
// identically.
function seedFor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

export default function ScrapbookIcon({ name, box, src, active, index, floatVariant }) {
  const seed = seedFor(name);
  const rot = ((seed % 60) - 30) * 1.4; // -42deg .. +42deg-ish spread
  const dx = ((seed % 7) - 3) * 18; // small horizontal scatter
  const style = {
    ...boxStyle(box),
    "--rot": `${rot}deg`,
    "--dx": `${dx}px`,
    "--delay": `${index * 0.12}s`,
    "--float-delay": `${(seed % 20) / 10}s`,
    "--float-dur": `${3.2 + (seed % 15) / 10}s`,
  };
  return (
    <img
      src={src}
      alt=""
      className={`scrap-icon float-v${floatVariant ?? seed % 3} ${active ? "in" : ""}`}
      style={style}
      draggable={false}
    />
  );
}
