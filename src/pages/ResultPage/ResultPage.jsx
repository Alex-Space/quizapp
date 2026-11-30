import { Button, Card } from '@components';
import { QuizContext, resetQuiz } from '@contexts/QuizContext';
import { mistakeWord, questionWord } from '@utils/constants';
import { useContext } from 'react';
import classes from './ResultPage.module.css';

export default function ResultPage() {
    const { quizState, dispatch } = useContext(QuizContext);
    const rightAnswers = quizState.score;
    const wrongAnswers = quizState.questionCount - rightAnswers;

    function handleButtonClick() {
        dispatch(resetQuiz());
    }

    return (
        <>
            <main className={classes.result}>
                <Card>
                    <picture>
                        <source srcSet={`${import.meta.env.BASE_URL}images/illustration2.webp`} type="image/webp" />
                        <img
                            src={`${import.meta.env.BASE_URL}images/illustration2.png`}
                            alt="illustration"
                            className={classes.illustration}
                            width={196}
                            height={196}
                        />
                    </picture>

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
                                {questionWord(rightAnswers)} и сделал{' '}
                                <span className={classes.incorrect}>{wrongAnswers}</span> {mistakeWord(wrongAnswers)}.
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
