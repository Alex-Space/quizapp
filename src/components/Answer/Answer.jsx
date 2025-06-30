import QuizData from '@assets/data/quiz_questions.json';
import { LoadingButton, RadioButton } from '@components';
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
                const label = document.querySelector(`label[for="option-${optionIndex}"]`);
                if (label) {
                    label.focus();
                }
                return;
            }

            if ((e.key === 'ArrowDown' || e.key === 'ArrowRight') && currentQuestion?.options) {
                e.preventDefault();
                const currentIndex = selectedOption
                    ? currentQuestion.options.indexOf(selectedOption)
                    : -1;
                const nextIndex = currentIndex < currentQuestion.options.length - 1 
                    ? currentIndex + 1 
                    : 0;
                const nextOption = currentQuestion.options[nextIndex];
                setSelectedOption(nextOption);
                const label = document.querySelector(`label[for="option-${nextIndex}"]`);
                if (label) {
                    label.focus();
                }
                return;
            }

            if ((e.key === 'ArrowUp' || e.key === 'ArrowLeft') && currentQuestion?.options) {
                e.preventDefault();
                const currentIndex = selectedOption
                    ? currentQuestion.options.indexOf(selectedOption)
                    : 0;
                const prevIndex = currentIndex > 0 
                    ? currentIndex - 1 
                    : currentQuestion.options.length - 1;
                const prevOption = currentQuestion.options[prevIndex];
                setSelectedOption(prevOption);
                const label = document.querySelector(`label[for="option-${prevIndex}"]`);
                if (label) {
                    label.focus();
                }
                return;
            }

            if (e.key === 'Backspace' && !isAnsweredRef.current) {
                e.preventDefault();
                setSelectedOption(null);
            }
        };

        document.addEventListener('keyup', handleKeyPress);
        return () => {
            document.removeEventListener('keyup', handleKeyPress);
        };
    }, [currentQuestion?.options, selectedOption]);

    const handleOptionChange = event => {
        setSelectedOption(event.target.value);
    };

    const handleAnswer = () => {
        if (!quizState.selectedQuestions.length) {
            console.error('Нет доступных вопросов');
            return;
        }

        if (!selectedOption) return;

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

    const getButtonText = () => {
        if (!isAnswered) {
            return 'Ответить';
        } else if (isAnswered && quizState.currentQuestionIndex + 1 === quizState.questionCount) {
            return 'Результат';
        } else if (isNextEnabled) {
            return 'Далее';
        }
        return 'Ответить';
    };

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
                <LoadingButton
                    isLoading={isLoading}
                    defaultText={getButtonText()}
                    onClick={isNextEnabled ? handleNext : handleAnswer}
                    isDisabled={!selectedOption}
                />
                <div className={classes.questionPos}>
                    {quizState.currentQuestionIndex + 1} / {quizState.questionCount}
                </div>
            </div>
        </>
    );
}
