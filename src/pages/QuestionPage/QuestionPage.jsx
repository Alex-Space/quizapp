import { Answer, Card, Icon, Question } from '@components';
import { QuizContext, resetQuiz } from '@contexts/QuizContext';
import { useContext } from 'react';
import classes from './QuestionPage.module.css';

export default function QuestionPage() {
    const { quizState, dispatch } = useContext(QuizContext);

    const mockSetup = () => {
        dispatch({
            type: 'SET_QUESTIONS_COUNT',
            payload: quizState.questionCount,
        });

        dispatch({
            type: 'GENERATE_QUESTIONS',
            payload: [
                {
                    question: 'Флаг какой страны изображен?',
                    correctAnswer: 'Нигерия',
                    flag: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Flag_of_Bahrain.svg',
                    options: ['Нигерия', 'Гана', 'Кения', 'ЮАР'],
                },
            ],
        });
    };

    if (!quizState.selectedQuestions.length) {
        return (
            <div>
                <button onClick={mockSetup}>Загрузить тестовые данные</button>
            </div>
        );
    }

    function handleClick() {
        dispatch(resetQuiz());
    }

    return (
        <>
            <main className={classes.questions}>
                <h1 className="visually-hidden">Викторина с вопросами</h1>
                <button className={classes.btn} onClick={handleClick} type="button">
                    <Icon name="close" className={classes.icon} />
                </button>
                <Card>
                    <Question />
                    <Answer />
                </Card>
            </main>
        </>
    );
}
