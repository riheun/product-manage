import { useState } from "react";
import './FlashCard.css';

function FlashCard({ data, onCorrect }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isScored, setIsScored] = useState(false);
    const [isWrong, setIsWrong] = useState(false);
    const [showResult, setShowResult] = useState(false)

    const flipCard = () => {
        if (!isFlipped) {
            setIsFlipped(true);
        }
    };

    const handleAnswer = (choice, e) => {
        e.stopPropagation();

        if (isScored) return;

        if (choice === data.quiz) {
            onCorrect();
            setIsScored(true);
            setShowResult(true);
        }
        else {
            setIsWrong(true);
        }
    };

    const retry = (e) => {
        e.stopPropagation();
        setIsWrong(false);
    }

    const showAnswer = (e) => {
        e.stopPropagation();
        setShowResult(true);
    }


    return (
        <div className={isFlipped || showResult ? "flash-card flipped" : "flash-card"}>
            <div className="card-content">

                {showResult ? (
                    <div className="answer-wrap">
                        <h3>🎉 정답입니다!</h3>
                        <p className="answer-text">{data.answer}</p>
                    </div>

                ) : isWrong ? (
                    <div>
                        <h3>💧 아쉽게도 틀렸습니다.</h3>

                        <button onClick={retry} className="retry">다시 풀기</button>
                        <button onClick={showAnswer} className="check">정답 확인</button>
                    </div>

                ) : (
                    <div className="question-wrap">
                        <p className="question-text">{data.question}</p>

                        <button onClick={(e) => handleAnswer(true, e)} className="true">O</button>
                        <button onClick={(e) => handleAnswer(false, e)} className="false">X</button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default FlashCard;