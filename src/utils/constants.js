import { pluralize } from '@utils/pluralize';

export const questionWord = rightAnswers => pluralize(rightAnswers, ['вопрос', 'вопроса', 'вопросов']);
export const mistakeWord = wrongAnswers => pluralize(wrongAnswers, ['ошибку', 'ошибки', 'ошибок']);

export const mobileWidth = 620;