import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import Leaderboard from "./Leaderboard";
import "./App.css";

const quizData = [
  { question: "Q1. 25 + 25 + 25 + 25 + 25 = ?", options: ["50", "10", "125", "150"], answer: "125" },
  { question: "Q2. A tank was half full and contained 55 liters of water. The full capacity of the tank is:", options: ["100 L", "110 L", "50 L", "105 L"], answer: "110 L" },
  { question: "Q3. (120 / 4) + (15 * 2) =", options: ["30", "40", "50", "60"], answer: "60" },
  { question: "Q4. If n - 9 = 20, then n =", options: ["29", "35", "40", "49"], answer: "29" },
  { question: "Q5. Which of the following is a composite number?", options: ["17", "19", "21", "23"], answer: "21" },
  { question: "Q6. The area of a triangle with base 50 cm and height 12 cm is:", options: ["300 sq cm", "350 sq cm", "520 sq cm", "600 sq cm"], answer: "300 sq cm" },
  { question: "Q7. 640 + 360 + 400 = ?", options: ["1230", "1000", "1250", "1400"], answer: "1400" },
  { question: "Q8. Find the missing number: 2, 4, 7, 11, 16, ?", options: ["17", "22", "25", "16"], answer: "22" },
  { question: "Q9. A decade is equal to how many years?", options: ["5", "12", "10", "100"], answer: "10" },
  { question: "Q10. Which of the following expression is correct?", options: ["7 + 7 / 7 * 7 = 50", "7 / 7 + 7 * 7 = 50", "7 * 7 / 7 + 7 = 50", "7 - 7 * 7 + 7 = 50"], answer: "7 / 7 + 7 * 7 = 50" },
  { question: "Q11. Which of the following is NOT a prime factorization?", options: ["2 * 2 * 3", "3 * 5 * 3", "3 * 5 * 2", "2 * 3 * 9"], answer: "2 * 3 * 9" },
  { question: "Q12. Add me to myself and multiply with 4. I become 40. Who am I?", options: ["1", "5", "8", "10"], answer: "5" },
  { question: "Q13. The ratio between cats to dogs in a pet shelter is 5 : 3. If there are 15 cats, how many dogs are there?", options: ["3", "5", "7", "9"], answer: "9" },
  { question: "Q14. Identify the co-prime numbers.", options: ["28 & 32", "32 & 49", "21 & 27", "69 & 87"], answer: "32 & 49" },
  { question: "Q15. If the perimeter of a regular decagon is 1800 cm, then each of its sides will be:", options: ["90 cm", "100 cm", "125 cm", "180 cm"], answer: "180 cm" },
  { question: "Q16. A number when divided by 8 gives a quotient of 25 and remainder 5. The number is:", options: ["205", "250", "105", "150"], answer: "205" },
  { question: "Q17. Which of these numbers have only two factors, one and the number itself?", options: ["37 + 1", "37 * 1", "37 * 37", "37 + 37"], answer: "37 * 1" },
  { question: "Q18. 400 + ___ + 500 = 450 + 450 + 450. Find the missing number.", options: ["200", "250", "350", "450"], answer: "450" },
  { question: "Q19. A machine produces 120 items in 20 minutes. How many items will it produce in 30 minutes?", options: ["100", "150", "180", "200"], answer: "180" },
  { question: "Q20. Virahanka numbers are:", options: ["1,3,6,10,...", "1,2,3,5,...", "1,4,9,16,...", "1,8,27,64,..."], answer: "1,2,3,5,..." }
];

function App() {
  const [step, setStep] = useState("start");
  const [form, setForm] = useState({ name: "", class: "", section: "", grno: "", house: "" });
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [startTime, setStartTime] = useState(null);
  const [password, setPassword] = useState("");
  const [isHost, setIsHost] = useState(false);

  // ✅ Timer hook (always on top, no condition)
  useEffect(() => {
    if (step === "quiz" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (step === "quiz" && timeLeft === 0) {
      handleNext();
    }
  }, [timeLeft, step]);

  const handleStart = () => {
    if (!form.name || !form.class || !form.section || !form.grno || !form.house) {
      alert("Please fill all fields!");
      return;
    }
    setStep("quiz");
    setStartTime(Date.now());
    setTimeLeft(30);
  };

  const handleOptionSelect = (option) => {
    if (selected) return;
    setSelected(option);
    const timeTaken = (Date.now() - startTime) / 1000;
    let points = 0;
    if (timeTaken <= 10) points = 20;
    else if (timeTaken <= 20) points = 15;
    else points = 10;

    if (option === quizData[index].answer) setScore((prev) => prev + points);
  };

  const handleNext = async () => {
    if (index + 1 < quizData.length) {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setTimeLeft(30);
      setStartTime(Date.now());
    } else {
      await addDoc(collection(db, "results"), { ...form, score, timestamp: new Date() });
      setStep("end");
    }
  };

  const handleHostLogin = () => {
    if (password === "@MathsDepartment1729") {
      setIsHost(true);
      setStep("leaderboard");
    } else alert("Incorrect password!");
  };

  // START SCREEN
  if (step === "start")
    return (
      <div className="start-container">
        <div className="card">
          <h1 className="title">🏫 Mental Maths Quiz</h1>
          <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Class" onChange={(e) => setForm({ ...form, class: e.target.value })} />
          <input placeholder="Section" onChange={(e) => setForm({ ...form, section: e.target.value })} />
          <input placeholder="GR No" onChange={(e) => setForm({ ...form, grno: e.target.value })} />
          <input placeholder="House" onChange={(e) => setForm({ ...form, house: e.target.value })} />
          <button className="start-btn" onClick={handleStart}>Start Quiz</button>

          <div className="host-login">
            <input type="password" placeholder="Host Password" onChange={(e) => setPassword(e.target.value)} />
            <button className="host-btn" onClick={handleHostLogin}>Host Login</button>
          </div>
        </div>
      </div>
    );

  // QUIZ SCREEN
  if (step === "quiz") {
    const q = quizData[index];
    return (
      <div className="quiz-container">
        <div className="timer-bar" style={{ width: `${(timeLeft / 30) * 100}%` }} />
        <div className="quiz-card">
          <h3>Question {index + 1}/{quizData.length}</h3>

          {q.image && (
            <img src={q.image} alt={`Question ${index + 1}`} className="question-image" />
          )}

          <h2>{q.question}</h2>
          <div className="options">
            {q.options.map((opt) => (
              <button
                key={opt}
                className={`option-btn ${
                  selected
                    ? opt === q.answer
                      ? "correct"
                      : opt === selected
                      ? "wrong"
                      : ""
                    : ""
                }`}
                onClick={() => handleOptionSelect(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          {selected && (
            <button className="next-btn" onClick={handleNext}>
              Next
            </button>
          )}
        </div>
      </div>
    );
  }

  // END SCREEN
  if (step === "end")
    return (
      <div className="end-container">
        <div className="card">
          <h2>🎉 Quiz Completed!</h2>
          <p>Your Final Score: <b>{score}</b></p>
        </div>
      </div>
    );

  // LEADERBOARD
  if (step === "leaderboard" && isHost) return <Leaderboard />;
}

export default App;
