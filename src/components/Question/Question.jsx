import { QuizContext } from '@contexts/QuizContext';
import { useContext } from 'react';
import classes from './Question.module.css';

export default function Question() {
    const { quizState } = useContext(QuizContext);

    if (
        !quizState.selectedQuestions ||
        !quizState.selectedQuestions.length ||
        quizState.currentQuestionIndex >= quizState.selectedQuestions.length
    ) {
        return (
            <header className={classes.header}>
                <div className={classes.loading}>Загрузка вопроса...</div>
            </header>
        );
    }

    const currentQuestion = quizState.selectedQuestions[quizState.currentQuestionIndex];

    return (
        <header className={classes.header}>
            <figure>
                <img
                    src={currentQuestion.flag}
                    alt="Флаг страны"
                    width={100}
                    height={60}
                    className={classes.quizImage}
                    onError={e => {
                        e.target.style.display = 'none';
                    }}
                />
                <figcaption className={classes.desc}>{currentQuestion.question}</figcaption>
            </figure>
        </header>
    );
}
