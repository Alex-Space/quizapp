import QuizData from '@assets/data/quiz_questions.json';
import Button from '@components/Button/Button';
import Icon from '@components/Icon/Icon';
import RadioButton from '@components/RadioButton/RadioButton';
import { QuizContext, regenerateOptions, setCurrentPage } from '@contexts/QuizContext';
import { useContext, useEffect, useRef, useState } from 'react';
import classes from './Answer.module.css';

export default function Answer() {
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isNextEnabled, setIsNextEnabled] = useState(false);
    const isAnsweredRef = useRef(isAnswered);
    const isLoadingRef = useRef(isLoading);
    const { quizState, dispatch } = useContext(QuizContext);
    const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];

    useEffect(() => {
        isAnsweredRef.current = isAnswered;
    }, [isAnswered]);

    useEffect(() => {
        isLoadingRef.current = isLoading;
    }, [isLoading]);

    useEffect(() => {
        const handleKeyPress = e => {
            if (isAnsweredRef.current || isLoadingRef.current) return;

            const digit = parseInt(e.key, 10);
            if (!isNaN(digit) && digit >= 1 && digit <= currentQuestion?.options.length) {
                e.preventDefault();
                const optionIndex = digit - 1;
                const optionValue = currentQuestion.options[optionIndex];
                setSelectedOption(optionValue);

                const radioInput = document.querySelector(`input[value="${optionValue}"]`);
                if (radioInput) {
                    radioInput.checked = true;
                }
                return;
            }

            if (e.key === 'Backspace' && !isAnsweredRef.current) {
                e.preventDefault();
                setSelectedOption(null);
                const checkedRadio = document.querySelector('input[name="question-option"]:checked');
                if (checkedRadio) {
                    checkedRadio.checked = false;
                }
            }
        };

        document.addEventListener('keydown', handleKeyPress);
        return () => {
            document.removeEventListener('keydown', handleKeyPress);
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

        const selectedRadio = document.querySelector('input[name="question-option"]:checked');
        if (!selectedRadio) return;

        const selectedOption = selectedRadio.value;
        const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];

        setIsLoading(true);

        setTimeout(() => {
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

            setIsNextEnabled(true);
            setIsLoading(false);
        }, 1500);
    };

    function handleNext() {
        dispatch(regenerateOptions(quizState.selectedQuestions, QuizData.countries, quizState.usedRightAnswerIndices));
        if (quizState.currentQuestionIndex + 1 === quizState.questionCount) {
            dispatch(setCurrentPage('Result'));
        } else {
            dispatch({ type: 'NEXT_QUESTION' });
            setIsAnswered(false);
            setSelectedOption(null);
            setIsNextEnabled(false);
        }
    }

    function getBtnText() {
        if (isLoading) {
            return (
                <Icon
                    iconClass={classes.preloader}
                    iconId="icon-preloader"
                    width="96"
                    height="32"
                    viewBox="0 0 96 32"
                    title="preloader"
                />
            );
        } else if (!isAnswered) {
            return 'Ответить';
        } else if (isNextEnabled) {
            return 'Далее';
        } else if (quizState.currentQuestionIndex + 1 === quizState.questionCount) {
            return 'Результат';
        }

        return 'Ответить';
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
                            selectedOption={selectedOption}
                            disabled={isAnswered || isLoading}
                        />
                    ))}
                </ul>
            </form>
            <div className={classes.submit}>
                <Button
                    btnText={getBtnText()}
                    isDisabled={!selectedOption || isLoading}
                    onClick={isNextEnabled ? handleNext : handleAnswer}
                />

                <div className={classes.questionPos}>
                    {quizState.currentQuestionIndex + 1} / {quizState.questionCount}
                </div>
            </div>
        </>
    );
}
