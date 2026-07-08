import { useState } from "react";
import { boxStyle } from "../lib/layout";

export default function QuizCharacter({
  q,
  charSrc,
  bubbleSrc,
  charBox,
  bubbleBox,
  answered,
  onAnswer,
  active,
  index,
}) {
  const [open, setOpen] = useState(false);

  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  const handleAnswer = (value) => {
    onAnswer(q.key, value);
    setOpen(false);
  };

  return (
    <div
      className={`quiz-char-wrap ${active ? "in" : ""}`}
      style={{ "--delay": `${index * 0.15}s` }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onClick={show}
    >
      <img
        src={charSrc}
        alt={q.question}
        className={`quiz-char ${answered !== undefined ? "answered" : ""}`}
        style={boxStyle(charBox)}
        draggable={false}
      />
      {answered !== undefined && <div className="quiz-check" style={boxStyle(charBox)} />}

      <div className={`quiz-bubble ${open ? "expanded" : ""}`} style={boxStyle(bubbleBox)}>
        <img src={bubbleSrc} alt="" className="bubble-bg" draggable={false} />
        <div className="bubble-content">
          {!open && <p className="bubble-sound">{q.sound}</p>}
          {open && (
            <>
              <p className="bubble-question">{q.question}</p>
              <div className="bubble-options">
                {q.options.map((opt) => (
                  <button
                    key={opt.value}
                    className={`bubble-option ${answered === opt.value ? "selected" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAnswer(opt.value);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
