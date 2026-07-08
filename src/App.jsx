import { useMemo, useRef, useState } from "react";
import HeroSection from "./components/HeroSection";
import WantSection from "./components/WantSection";
import QuizSection from "./components/QuizSection";
import ResultSection from "./components/ResultSection";
import { QUESTIONS } from "./lib/layout";
import "./App.css";

export default function App() {
  const [answers, setAnswers] = useState({});
  const resultRef = useRef(null);

  const handleAnswer = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const allAnswered = useMemo(
    () => QUESTIONS.every((q) => answers[q.key] !== undefined),
    [answers]
  );

  const scrollToResult = () => {
    resultRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="scroll-container">
      <HeroSection />
      <WantSection />
      <QuizSection
        answers={answers}
        onAnswer={handleAnswer}
        allAnswered={allAnswered}
        onSeeResult={scrollToResult}
      />
      <div ref={resultRef}>
        <ResultSection answers={answers} allAnswered={allAnswered} />
      </div>
    </div>
  );
}
