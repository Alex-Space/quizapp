import QuizData from '@assets/data/quiz_questions.json';
import Button from '@components/Button/Button';
import RadioButton from '@components/RadioButton/RadioButton';
import { QuizContext, regenerateOptions, setCurrentPage } from '@contexts/QuizContext';
import { useContext, useEffect, useState } from 'react';
import classes from './Answer.module.css';

export default function Answer() {
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const { quizState, dispatch } = useContext(QuizContext);
    const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];

    useEffect(() => {
        const handleDigitKeyPress = e => {
            if (isAnswered) return;

            const key = e.key;
            const digit = parseInt(key, 10);

            if (!isNaN(digit) && digit >= 1 && digit <= currentQuestion?.options.length) {
                const optionIndex = digit - 1;
                const optionValue = currentQuestion.options[optionIndex];
                setSelectedOption(optionValue);

                const radioInput = document.querySelector(`input[value="${optionValue}"]`);
                if (radioInput) {
                    radioInput.checked = true;
                }
            }
        };

        document.addEventListener('keyup', handleDigitKeyPress);
        return () => {
            document.removeEventListener('keyup', handleDigitKeyPress);
        };
    }, [currentQuestion?.options, isAnswered]);

    const handleOptionChange = event => {
        setSelectedOption(event.target.value);
    };

    const handleAnswer = () => {
        if (!quizState.selectedQuestions.length) {
            console.error('Нет доступных вопросов');
            return;
        }

        const selectedRadio = document.querySelector('input[name="question-option"]:checked');
        if (!selectedRadio) return;

        const selectedOption = selectedRadio.value;
        const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];
        const isCorrect = selectedOption === currentQuestion.correctAnswer;

        setIsAnswered(true);

        dispatch({
            type: 'ADD_ANSWER',
            payload: {
                question: currentQuestion.question,
                userAnswer: selectedOption,
                isCorrect,
            },
        });

        if (isCorrect) {
            dispatch({ type: 'ADD_RIGHT_ANSWER', payload: selectedOption });
            dispatch({ type: 'INCREMENT_SCORE' });
        }
    };

    function handleNext() {
        dispatch(regenerateOptions(quizState.selectedQuestions, QuizData.countries, quizState.usedRightAnswerIndices));
        if (quizState.currentQuestionIndex + 1 === quizState.questionCount) {
            dispatch(setCurrentPage('Result'));
        } else {
            dispatch({ type: 'NEXT_QUESTION' });
            setIsAnswered(false);
            setSelectedOption(null);
        }
    }

    function getBtnText() {
        if (!isAnswered) {
            return 'Ответить';
        } else if (quizState.currentQuestionIndex + 1 === quizState.questionCount) {
            return 'Результат';
        }

        return 'Далее';
    }

    return (
        <>
            <form action="" className={isAnswered ? classes.isAnswered : ''}>
                <ul className={classes.answerList}>
                    {currentQuestion?.options.map((option, index) => (
                        <RadioButton
                            key={index}
                            option={option}
                            index={index}
                            handleOptionChange={handleOptionChange}
                            isAnswered={isAnswered}
                            isCorrect={isAnswered && option === currentQuestion.correctAnswer}
                            isSelected={isAnswered && option === selectedOption}
                        />
                    ))}
                </ul>
            </form>
            <div className={classes.submit}>
                <Button
                    btnText={getBtnText()}
                    isDisabled={!selectedOption}
                    onClick={isAnswered ? handleNext : handleAnswer}
                />

                <div className={classes.questionPos}>
                    {quizState.currentQuestionIndex + 1} / {quizState.questionCount}
                </div>
            </div>
        </>
    );
}
