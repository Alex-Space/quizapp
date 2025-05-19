import Footer from '@components/Footer/Footer';
import Logo from '@components/Logo/Logo';
import { initialState, QuizContext, quizReducer } from '@contexts/QuizContext';
import QuestionPage from '@pages/QuestionPage/QuestionPage';
import ResultPage from '@pages/ResultPage/ResultPage';
import StartQuizPage from '@pages/StartQuizPage/StartQuizPage';
import { useReducer } from 'react';

function App() {
    const [quizState, dispatch] = useReducer(quizReducer, initialState);

    const pages = {
        StartQuiz: <StartQuizPage />,
        Question: <QuestionPage />,
        Result: <ResultPage />,
    };

    return (
        <QuizContext.Provider value={{ quizState, dispatch }}>
            <Logo />
            {pages[quizState.currentPage]}
            <Footer />
        </QuizContext.Provider>
    );
}

export default App;
