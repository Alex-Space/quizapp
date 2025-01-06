import QuestionsPage from './pages/StartQuizPage/StartQuizPage';
import WelcomePage from './pages/WelcomePage/WelcomePage';
import ResultPage from './pages/ResultPage/ResultPage';

function App() {
	
	function getPage(page) {
		if (page === 'Welcome') {
            return <WelcomePage />;
        } else if (page === 'StartQuiz') {
            return <QuestionsPage />;
        } else if (page === 'Result') {
            return <ResultPage />;
        }
	}

    return (
		getPage('StartQuiz')
    );
}

export default App;
