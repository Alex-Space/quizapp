import illustration_alt from '@assets/images/Illustration2.png';
import illustration from '@assets/images/Illustration2.webp';
import Button from '@components/Button/Button';
import Card from '@components/Card/Card';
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
                        <source srcSet={illustration} type="image/webp" />
                        <img
                            src={illustration_alt}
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
