import Footer from '@components/Footer/Footer';
import Logo from '@components/Logo/Logo';
import ResultPage from '@pages/ResultPage/ResultPage';
import QuestionsPage from '@pages/StartQuizPage/StartQuizPage';
import WelcomePage from '@pages/WelcomePage/WelcomePage';

function App() {
    let currentPage = 'Result';

    const pages = {
        Welcome: <WelcomePage />,
        StartQuiz: <QuestionsPage />,
        Result: <ResultPage />,
    };

    return (
        <>
            <Logo />
            {pages[currentPage]}
            <Footer />
        </>
    );
}

export default App;
