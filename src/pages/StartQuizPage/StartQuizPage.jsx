import QuizData from '@assets/data/quiz_questions.json';
import illustration from '@assets/images/Illustration1.webp';
import Button from '@components/Button/Button';
import Card from '@components/Card/Card';
import Counter from '@components/Counter/Counter';
import { QuizContext } from '@contexts/QuizContext';
import { useContext, useState } from 'react';
import { generateRandomQuestions, setCurrentPage } from '@contexts/QuizContext/actions';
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
                <img src={illustration} alt="illustration" className={classes.illustration} />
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
