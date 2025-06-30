import { Icon } from '@components';
import classes from './RadioButton.module.css';

export default function RadioButton({
    option,
    handleOptionChange,
    index,
    isAnswered,
    isCorrect,
    isSelected,
    selectedOption,
    disabled,
}) {
    const getAnswerClass = () => {
        if (!isAnswered) return classes.answer;

        if (isCorrect) return `${classes.answer} ${classes.correctAnswer}`;
        if (isSelected && !isCorrect) return `${classes.answer} ${classes.incorrectAnswer}`;

        return classes.answer;
    };

    const getIconClass = () => {
        if (!isAnswered) return 'visually-hidden';

        if (isCorrect) return `${classes.icon} answer-correct`;
        if (isSelected && !isCorrect) return `${classes.icon} answer-incorrect`;

        return 'visually-hidden';
    };

    const getIconName = () => {
        if (!isAnswered) return null;

        if (isCorrect) return 'answer-correct';
        if (isSelected && !isCorrect) return 'answer-incorrect';

        return null;
    };

    const handleKeyUp = (e) => {
        if (disabled) return;

        if (e.key === ' ') {
            e.preventDefault();
            document.getElementById(`option-${index}`).click();
        }
    };

    const handleFocus = () => {
        if (!disabled) {
            document.getElementById(`option-${index}`).click();
        }
    };

    const iconName = getIconName();

    return (
        <li key={option}>
            <label
                htmlFor={`option-${index}`}
                tabIndex={0}
                onKeyUp={handleKeyUp}
                onFocus={handleFocus}
            >
                <input
                    type="radio"
                    id={`option-${index}`}
                    name="question-option"
                    value={option}
                    className="visually-hidden"
                    onChange={handleOptionChange}
                    disabled={disabled}
                    tabIndex="-1"
                    aria-labelledby={`option-label-${index}`}
                    checked={selectedOption === option}
                />
                <div className={getAnswerClass()}>
                    <span className={classes.number}>{index + 1}</span>
                    <span id={`option-label-${index}`} className={classes.option}>
                        {option}
                    </span>
                    {iconName && <Icon name={iconName} className={getIconClass()} />}
                </div>
            </label>
        </li>
    );
}
