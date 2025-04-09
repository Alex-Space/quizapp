import { useState } from 'react';
import Icon from '@components/Icon/Icon';
import classes from './Counter.module.css';

export default function Counter({ questionNumber }) {
    const [value, setValue] = useState(questionNumber);

    const handleDecrease = () => {
        setValue(prevValue => (prevValue > 1 ? prevValue - 1 : 1));
    };

    const handleIncrease = () => {
        setValue(prevValue => prevValue + 1);
    };

    const handleChange = e => {
        const newValue = parseInt(e.target.value, 10);
        if (!isNaN(newValue)) {
            if (newValue < 1) {
                setValue(1);
            } else {
                setValue(newValue);
            }
        } else {
            setValue(1);
        }
    };

    return (
        <div className={classes.counter}>
            <label className={classes.label} htmlFor="questions-number">
                Выбери количество вопросов:
            </label>
            <div className={classes.inner}>
                <button type="button" className={classes.btn} onClick={handleDecrease}>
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
                />
                <button type="button" className={classes.btn} onClick={handleIncrease}>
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
