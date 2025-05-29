export const initialState = {
    currentPage: 'StartQuiz',
    questionCount: 18,
    answers: [],
    currentQuestionIndex: 1,
    selectedQuestions: [],
    usedQuestionIndices: [],
    usedRightAnswerIndices: [],
    score: 0,
};

export function quizReducer(state, action) {
    const nextIndex = state.currentQuestionIndex + 1;

    switch (action.type) {
        case 'SET_CURRENT_PAGE':
            return { ...state, currentPage: action.payload };
        case 'SET_QUESTIONS_COUNT':
            return { ...state, questionCount: action.payload };
        case 'GENERATE_QUESTIONS':
            return {
                ...state,
                selectedQuestions: action.payload,
                currentQuestionIndex: 0,
                usedQuestionIndices: [],
            };
        case 'REGENERATE_OPTIONS':
            return {
                ...state,
                selectedQuestions: action.payload,
            };
        case 'ADD_RIGHT_ANSWER':
            return {
                ...state,
                usedRightAnswerIndices: [...state.usedRightAnswerIndices, action.payload],
            };
        case 'NEXT_QUESTION':
            if (state.selectedQuestions.length === 0) {
                console.error('Нет вопросов для перехода');
                return state;
            }
            return {
                ...state,
                currentQuestionIndex:
                    nextIndex <= state.selectedQuestions.length ? nextIndex : state.currentQuestionIndex,
                usedQuestionIndices: [...state.usedQuestionIndices, state.currentQuestionIndex],
            };
        case 'ADD_ANSWER':
            return { ...state, answers: [...state.answers, action.payload] };
        case 'INCREMENT_SCORE':
            return { ...state, score: state.score + 1 };
        case 'RESET_QUIZ':
            return initialState;
        default:
            return state;
    }
}
