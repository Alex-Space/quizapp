import QuizData from '@/data/quiz_questions.json';
import { Card, Counter, LoadingButton } from '@components';
import { QuizContext } from '@contexts/QuizContext';
import { generateRandomQuestions, setCurrentPage } from '@contexts/QuizContext/actions';
import { useContext, useState } from 'react';
import classes from './StartQuizPage.module.css';

export default function StartQuizPage() {
    const [isQuizStarted, setIsQuizStarted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { quizState, dispatch } = useContext(QuizContext);

    function handleStartQuiz() {
        setIsQuizStarted(true);
        setIsLoading(true);
        setTimeout(function () {
            dispatch(generateRandomQuestions(QuizData.questions, QuizData.countries, quizState.questionCount));
            dispatch(setCurrentPage('Question'));
        }, 1500);
    }

    return (
        <>
            <main className={classes.welcome}>
                <picture>
                    <source srcSet={`${import.meta.env.BASE_URL}images/illustration1.webp`} type="image/webp" />
                    <img
                        src={`${import.meta.env.BASE_URL}images/illustration1.png`}
                        alt="illustration"
                        className={classes.illustration}
                        width={135}
                        height={146}
                    />
                </picture>
                <Card>
                    <header className={classes.header}>
                        <h1 className={classes.h1}>Добро пожаловать </h1>
                        <span className={classes.desc}>на викторину по странам и столицам!</span>
                    </header>
                    <Counter questionNumber={quizState.questionCount} isQuizStarted={isQuizStarted} />
                    <LoadingButton
                        isLoading={isLoading}
                        defaultText="Начать"
                        onClick={handleStartQuiz}
                        isDisabled={isQuizStarted}
                    />
                </Card>
            </main>
        </>
    );
}
