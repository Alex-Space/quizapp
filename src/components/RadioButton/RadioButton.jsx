import Icon from '@components/Icon/Icon';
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

    const getIconId = () => {
        if (!isAnswered) return '#';

        if (isCorrect) return `answer-correct`;
        if (isSelected && !isCorrect) return `answer-incorrect`;

        return '#';
    };

    return (
        <li key={option}>
            <label
                htmlFor={`option-${index}`}
                tabIndex={0}
                onKeyUp={e => {
                    if (e.key === ' ' && !disabled) {
                        e.preventDefault();
                        document.getElementById(`option-${index}`).click();
                    }
                }}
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
                    <Icon
                        iconClass={getIconClass()}
                        iconId={`icon-${getIconId()}`}
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        title="result-icon"
                    />
                </div>
            </label>
        </li>
    );
}
