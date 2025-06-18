import QuizData from '@assets/data/quiz_questions.json';
import LoadingButton from '@components/Button/LoadingButton';
import Card from '@components/Card/Card';
import Counter from '@components/Counter/Counter';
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
                    <source srcSet="/images/Illustration1.webp" type="image/webp" />
                    <img
                        src="/images/Illustration1.png"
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
