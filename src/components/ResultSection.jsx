import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";
import { LAYOUT } from "../lib/layout";
import { ASSETS } from "../lib/assets";
import TypewriterText from "./TypewriterText";
import { predictGenre, GENRE_INFO } from "../lib/genreLogic";
import { saveQuizResponse } from "../lib/supabaseClient";

export default function ResultSection({ answers, allAnswered }) {
  const [viewRef, inView] = useInView(0.3);
  const [revealed, setRevealed] = useState(false);
  const [saved, setSaved] = useState(false);

  const genre = allAnswered ? predictGenre(answers) : null;

  useEffect(() => {
    if (inView && allAnswered && !revealed) {
      const t = setTimeout(() => setRevealed(true), 2200);
      return () => clearTimeout(t);
    }
  }, [inView, allAnswered, revealed]);

  useEffect(() => {
    if (revealed && genre && !saved) {
      saveQuizResponse(answers, genre);
      setSaved(true);
    }
  }, [revealed, genre, saved, answers]);

  const info = genre ? GENRE_INFO[genre] : null;

  return (
    <section className="panel sec4" ref={viewRef}>
      {!allAnswered && (
        <div className="incomplete-note">
          Answer all 5 questions in the quiz above to get your results!
        </div>
      )}

      {allAnswered && (
        <>
          <TypewriterText
            box={LAYOUT.sec4.text_drumroll}
            active={inView}
            delay={0.1}
            steps={22}
            duration={1.3}
            className="drumroll-text"
          >
            DRUMMMMMMMMMROOOOLLLLLLLL
          </TypewriterText>
          <TypewriterText
            box={LAYOUT.sec4.text_pleaseee}
            active={inView}
            delay={1.1}
            steps={12}
            duration={0.9}
            className="pleaseee-text"
          >
            PLEASEEEEEE
          </TypewriterText>

          <div className={`genre-reveal ${revealed ? "in" : ""}`}>
            <div className="results-label" style={resultsLabelStyle()}>
              RESULTS
            </div>
            <div className="genre-name-wrap" style={genreNameStyle()}>
              <div className="genre-name">{genre}</div>
              {info && (
                <ul className="genre-games">
                  {info.popularGames.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              )}
              <a
                href={info?.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="steam-link"
              >
                See more {genre} games on Steam →
              </a>
            </div>

            <a
              href={info?.steamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-cursor-wrap"
              style={pctStyle(LAYOUT.sec4.cursor_link)}
            >
              <img src={ASSETS.cursor_link} alt="Click to see games on Steam" draggable={false} />
            </a>
          </div>
        </>
      )}
    </section>
  );
}

function pctStyle([left, top, width, height]) {
  return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` };
}

function resultsLabelStyle() {
  const [left, top, width] = LAYOUT.sec4.text_genre;
  return { left: `${left}%`, top: `${top}%`, width: `${width}%` };
}

function genreNameStyle() {
  const [left, top, width] = LAYOUT.sec4.text_genre;
  return { left: `${left}%`, top: `${top + 9}%`, width: `${width}%` };
}
