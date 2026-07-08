import { useInView } from "../hooks/useInView";
import { LAYOUT, QUESTIONS } from "../lib/layout";
import { ASSETS } from "../lib/assets";
import TypewriterText from "./TypewriterText";
import QuizCharacter from "./QuizCharacter";

export default function QuizSection({ answers, onAnswer, allAnswered, onSeeResult }) {
  const [viewRef, inView] = useInView(0.3);

  return (
    <section className="panel sec3" ref={viewRef}>
      <TypewriterText
        box={LAYOUT.sec3.text_quiztitle}
        active={inView}
        delay={0.2}
        steps={20}
        duration={1.1}
        className="quiz-title-text"
      >
        TAKE A SHORT QUIZ!!
      </TypewriterText>

      <div
        className={`fade-in-simple ${inView ? "in" : ""} just-do-it-text`}
        style={boxToStyle(LAYOUT.sec3.text_justdoit)}
      >
        JUST DO IT!!
      </div>

      {QUESTIONS.map((q, i) => (
        <QuizCharacter
          key={q.key}
          q={q}
          charSrc={ASSETS[q.character]}
          bubbleSrc={ASSETS[q.bubble]}
          charBox={LAYOUT.sec3[q.character]}
          bubbleBox={LAYOUT.sec3[q.bubble]}
          answered={answers[q.key]}
          onAnswer={onAnswer}
          active={inView}
          index={i}
        />
      ))}

      <div className={`quiz-footer-text ${inView ? "in" : ""}`}>
        hover the mouse over the dialogue to answer the quiz
      </div>

      {allAnswered && (
        <button className="see-result-btn" onClick={onSeeResult}>
          See my result ↓
        </button>
      )}
    </section>
  );
}

function boxToStyle([left, top, width, height]) {
  return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` };
}
