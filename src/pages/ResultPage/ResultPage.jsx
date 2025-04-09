import illustration from '@assets/images/Illustration2.webp';
import Button from '@components/Button/Button';
import Card from '@components/Card/Card';
import classes from './ResultPage.module.css';

export default function ResultPage() {
    const quizResult = {
        rightAnswers: 12,
        wrongAnswers: 0,
    };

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
                        {quizResult.wrongAnswers === 0 && (
                            <div className={classes.desc}>
                                Ты ответил правильно <br />
                                на все вопросы. Так держать!
                            </div>
                        )}
                        {quizResult.wrongAnswers > 0 && quizResult.rightAnswers > 0 && (
                            <div className={classes.desc}>
                                Ты ответил правильно <br /> на <span className={classes.correct}>12</span> вопросов и
                                сделал <span className={classes.incorrect}>6</span> ошибок.
                            </div>
                        )}
                        {quizResult.rightAnswers === 0 && (
                            <div className={classes.desc}>Ты не ответил ни на один вопрос. Попробуй еще!</div>
                        )}
                    </header>
                    <div className={classes.resultBtnOuter}>
                        <Button btnText="Попробовать еще" />
                    </div>
                </Card>
            </main>
        </>
    );
}
