import * as QuizData from '@assets/data/quiz_questions.json';
import Icon from '@components/Icon/Icon';
import { useKeyPress } from '@hooks/useKeyPress';
import { useState, useEffect, useContext } from 'react';
import { QuizContext } from '@contexts/QuizContext';
import classes from './Counter.module.css';

export default function Counter({ questionNumber, isQuizStarted }) {
    const { dispatch } = useContext(QuizContext);
    const [value, setValue] = useState(questionNumber);
    const questions = QuizData.questions;

    useEffect(() => {
        dispatch({
            type: 'SET_QUESTIONS_COUNT',
            payload: value,
        });
    }, [value, dispatch]);

    const handleDecrease = () => {
        const newValue = value > 1 ? value - 1 : 1;
        setValue(newValue);
    };

    const handleIncrease = () => {
        const newValue = value < questions.length ? value + 1 : value;
        setValue(newValue);
    };

    const handleChange = e => {
        const newValue = parseInt(e.target.value, 10);
        if (!isNaN(newValue)) {
            if (newValue < 1) {
                setValue(1);
            } else if (newValue > questions.length) {
                setValue(questions.length);
            } else {
                setValue(newValue);
            }
        } else {
            setValue(1);
        }
    };

    useKeyPress('-', handleDecrease);
    useKeyPress('+', handleIncrease);

    return (
        <div className={classes.counter}>
            <label className={classes.label} htmlFor="questions-number">
                Выбери количество вопросов:
            </label>
            <div className={classes.inner}>
                <button
                    type="button"
                    className={`${classes.btn}`}
                    onClick={handleDecrease}
                    disabled={value <= 1 || isQuizStarted}
                >
                    <Icon
                        iconClass={classes.icon}
                        iconId="icon-minus"
                        width="60"
                        height="60"
                        viewBox="0 0 60 60"
                        title="minus"
                    />
                </button>
                <input
                    type="number"
                    name="questions-number"
                    className={classes.questionNumber}
                    value={value}
                    id="questions-number"
                    onChange={handleChange}
                    disabled={isQuizStarted}
                />
                <button
                    type="button"
                    className={`${classes.btn}`}
                    onClick={handleIncrease}
                    disabled={value >= questions.length || isQuizStarted}
                >
                    <Icon
                        iconClass={classes.icon}
                        iconId="icon-plus"
                        width="60"
                        height="60"
                        viewBox="0 0 60 60"
                        title="plus"
                    />
                </button>
            </div>
        </div>
    );
}
