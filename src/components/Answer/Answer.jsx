import Button from '@components/Button/Button';
import RadioButton from '@components/RadioButton/RadioButton';
import { QuizContext } from '@contexts/QuizContext';
import { setCurrentPage } from '@contexts/QuizContext/actions';
import { useContext, useEffect, useState } from 'react';
import classes from './Answer.module.css';

export default function Answer() {
    const [selectedOption, setSelectedOption] = useState(null);
    const { quizState, dispatch } = useContext(QuizContext);
    const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];

    useEffect(() => {
        const handleDigitKeyPress = e => {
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

        document.addEventListener('keydown', handleDigitKeyPress);
        return () => {
            document.removeEventListener('keydown', handleDigitKeyPress);
        };
    }, [currentQuestion?.options]);

    const handleOptionChange = event => {
        setSelectedOption(event.target.value);
    };

    const handleAnswer = () => {
        if (!quizState.selectedQuestions.length) {
            console.error('Нет доступных вопросов');
            return;
        }

        if (quizState.currentQuestionIndex + 1 === quizState.questionCount) {
            dispatch(setCurrentPage('Result'));
        }

        const selectedRadio = document.querySelector('input[name="question-option"]:checked');

        if (!selectedRadio) return;

        const selectedOption = selectedRadio.value;
        const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];

        if (!currentQuestion) {
            console.error('Текущий вопрос не найден');
            return;
        }

        const isCorrect = selectedOption === currentQuestion.correctAnswer;

        dispatch({
            type: 'ADD_ANSWER',
            payload: {
                question: currentQuestion.question,
                userAnswer: selectedOption,
                isCorrect,
            },
        });

        if (isCorrect) {
            dispatch({ type: 'INCREMENT_SCORE' });
        }

        dispatch({
            type: 'NEXT_QUESTION',
            payload: quizState.currentQuestionIndex,
        });
    };

    return (
        <>
            <form action="">
                <ul className={classes.answerList}>
                    {currentQuestion?.options.map((option, index) => (
                        <RadioButton
                            key={index}
                            option={option}
                            index={index}
                            handleOptionChange={handleOptionChange}
                        />
                    ))}
                </ul>
            </form>
            <div className={classes.submit}>
                <div>
                    <Button btnText="Ответить" isDisabled={!selectedOption} onClick={handleAnswer} />
                </div>
                <div className={classes.questionPos}>
                    {quizState.currentQuestionIndex} / {quizState.questionCount}
                </div>
            </div>
        </>
    );
}
