import { generateOptions } from '@utils/generateOptions';

export const setQuestionsCount = count => ({
    type: 'SET_QUESTIONS_COUNT',
    payload: count,
});

export const addAnswer = answer => ({
    type: 'ADD_ANSWER',
    payload: answer,
});

export const nextQuestion = usedIndex => ({
    type: 'NEXT_QUESTION',
    payload: usedIndex,
});

export const incrementScore = () => ({
    type: 'INCREMENT_SCORE',
});

export const resetQuiz = () => ({
    type: 'RESET_QUIZ',
});

export const setCurrentPage = pageName => ({
    type: 'SET_CURRENT_PAGE',
    payload: pageName,
});

export const generateRandomQuestions = (allQuestions, allCountries, count) => {
    const shuffledQuestions = [...allQuestions].sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffledQuestions.slice(0, count);
    const questionsWithOptions = selectedQuestions.map(question => ({
        ...question,
        options: generateOptions(question.correctAnswer, allCountries, 4),
    }));

    return {
        type: 'GENERATE_QUESTIONS',
        payload: questionsWithOptions,
    };
};
