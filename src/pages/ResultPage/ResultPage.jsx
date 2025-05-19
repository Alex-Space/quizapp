import illustration from '@assets/images/Illustration2.webp';
import Button from '@components/Button/Button';
import Card from '@components/Card/Card';
import classes from './ResultPage.module.css';
import { useContext } from 'react';
import { QuizContext } from '@contexts/QuizContext';
import { setCurrentPage, resetQuiz } from '@contexts/QuizContext';
import { pluralize } from '@utils/pluralize';

export default function ResultPage() {
    const { quizState, dispatch } = useContext(QuizContext);
    const rightAnswers = quizState.score;
    const wrongAnswers = quizState.questionCount - rightAnswers;

    const questionWord = pluralize(rightAnswers, ['вопрос', 'вопроса', 'вопросов']);
    const mistakeWord = pluralize(wrongAnswers, ['ошибку', 'ошибки', 'ошибок']);

    function handleButtonClick() {
        dispatch(resetQuiz());
        dispatch(setCurrentPage('StartQuiz'));
    }

    return (
        <>
            <main className={classes.result}>
                <Card>
                    <img
                        src={illustration}
                        alt="illustration"
                        className={classes.illustration}
                        width={196}
                        height={196}
                    />
                    <header className={classes.header}>
                        <h1 className={classes.h1}>Результат</h1>
                        {wrongAnswers === 0 && (
                            <div className={classes.desc}>
                                Ты ответил правильно <br />
                                на все вопросы. Так держать!
                            </div>
                        )}
                        {wrongAnswers > 0 && rightAnswers > 0 && (
                            <div className={classes.desc}>
                                Ты ответил правильно <br /> на <span className={classes.correct}>{rightAnswers}</span>{' '}
                                {questionWord} и сделал <span className={classes.incorrect}>{wrongAnswers}</span>{' '}
                                {mistakeWord}.
                            </div>
                        )}
                        {rightAnswers === 0 && (
                            <div className={classes.desc}>Ты не ответил ни на один вопрос. Попробуй еще!</div>
                        )}
                    </header>
                    <div className={classes.resultBtnOuter}>
                        <Button btnText="Попробовать еще" onClick={handleButtonClick} />
                    </div>
                </Card>
            </main>
        </>
    );
}
