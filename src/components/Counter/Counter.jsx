import * as QuizData from '@assets/data/quiz_questions.json';
import Icon from '@components/Icon/Icon';
import { QuizContext } from '@contexts/QuizContext';
import { useKeyPress } from '@hooks/useKeyPress';
import { useContext, useEffect, useRef, useState } from 'react';
import classes from './Counter.module.css';
import { mobileWidth } from '@utils/constants';

export default function Counter({ questionNumber, isQuizStarted }) {
    const { dispatch } = useContext(QuizContext);
    const questions = QuizData.questions;
    const [isMobile, setIsMobile] = useState(window.innerWidth <= mobileWidth);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= mobileWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const [inputValue, setInputValue] = useState(String(questionNumber));
    const [value, setValue] = useState(questionNumber);
    const prevValidValue = useRef(String(questionNumber));

    useEffect(() => {
        dispatch({
            type: 'SET_QUESTIONS_COUNT',
            payload: value,
        });
    }, [value, dispatch]);

    const handleDecrease = () => {
        const newValue = value > 1 ? value - 1 : 1;
        setValue(newValue);
        setInputValue(String(newValue));
        prevValidValue.current = String(newValue);
    };

    const handleIncrease = () => {
        const newValue = value < questions.length ? value + 1 : value;
        setValue(newValue);
        setInputValue(String(newValue));
        prevValidValue.current = String(newValue);
    };

    const handleKeyUp = (e, handler) => {
        if (e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            handler();
        }

        if (e.key === 'Enter') {
            e.preventDefault();
            e.stopPropagation();
            handler();
        }
    };

    const handleChange = e => {
        const val = e.target.value.trim();

        if (val === '') {
            setInputValue('');
            return;
        }

        if (/^\d+$/.test(val)) {
            if (val.length > 1 && val.startsWith('0')) {
                setInputValue(prevValidValue.current);
                return;
            }

            let num = parseInt(val, 10);

            if (num === 0) {
                num = 1;
            }

            if (num > questions.length) {
                num = questions.length;
            }

            setInputValue(String(num));
            setValue(num);
            prevValidValue.current = String(num);
        } else {
            setInputValue(prevValidValue.current);
        }
    };

    const handleBlur = () => {
        if (inputValue === '' || inputValue === '0') {
            setInputValue('1');
            setValue(1);
            prevValidValue.current = '1';
        }
    };

    const displayedValue = isQuizStarted ? String(value) : inputValue;

    useKeyPress('-', () => {
        if (!isQuizStarted) handleDecrease();
    });
    useKeyPress('+', () => {
        if (!isQuizStarted) handleIncrease();
    });

    return (
        <div className={classes.counter}>
            <label className={classes.label} htmlFor="questions-number">
                Выбери количество вопросов:
            </label>
            <div className={classes.inner}>
                <button
                    type="button"
                    className={`${classes.btn} ${isQuizStarted ? classes.started : ''}`}
                    onKeyUp={e => handleKeyUp(e, handleDecrease)}
                    onClick={e => {
                        if (e.detail > 0 || e.nativeEvent?.key === ' ') {
                            handleDecrease();
                        }
                    }}
                    disabled={value <= 1 || isQuizStarted}
                    aria-label="Уменьшить количество вопросов"
                >
                    <Icon name={isMobile ? "minus-mobile" : "minus"} className={classes.icon} />
                </button>
                <input
                    type="text"
                    name="questions-number"
                    className={classes.questionNumber}
                    value={displayedValue}
                    id="questions-number"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isQuizStarted}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                    spellCheck={false}
                />
                <button
                    type="button"
                    className={`${classes.btn} ${isQuizStarted ? classes.started : ''}`}
                    onKeyUp={e => handleKeyUp(e, handleIncrease)}
                    onClick={e => {
                        if (e.detail > 0 || e.nativeEvent?.key === ' ') {
                            handleIncrease();
                        }
                    }}
                    disabled={value >= questions.length || isQuizStarted}
                    aria-label="Увеличить количество вопросов"
                >
                    <Icon name={isMobile ? "plus-mobile" : "plus"} className={classes.icon} />
                </button>
            </div>
        </div>
    );
}
