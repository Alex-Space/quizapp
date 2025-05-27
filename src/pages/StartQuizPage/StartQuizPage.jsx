import QuizData from '@assets/data/quiz_questions.json';
import illustration_alt from '@assets/images/Illustration1.png';
import illustration from '@assets/images/Illustration1.webp';
import Button from '@components/Button/Button';
import Card from '@components/Card/Card';
import Counter from '@components/Counter/Counter';
import { QuizContext } from '@contexts/QuizContext';
import { generateRandomQuestions, setCurrentPage } from '@contexts/QuizContext/actions';
import { useContext, useState } from 'react';
import classes from './StartQuizPage.module.css';

export default function StartQuizPage() {
    const [isQuizStarted, setIsQuizStarted] = useState(false);
    const { quizState, dispatch } = useContext(QuizContext);

    function handleStartQuiz() {
        setIsQuizStarted(true);
        dispatch(generateRandomQuestions(QuizData.questions, QuizData.countries, quizState.questionCount));
        dispatch(setCurrentPage('Question'));
    }

    return (
        <>
            <main className={classes.welcome}>
                <picture>
                    <source srcSet={illustration} type="image/webp" />
                    <img
                        src={illustration_alt}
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
                    <Button btnText="Начать" onClick={handleStartQuiz} isDisabled={isQuizStarted} />
                </Card>
            </main>
        </>
    );
}
