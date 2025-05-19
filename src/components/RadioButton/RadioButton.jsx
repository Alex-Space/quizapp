import classes from './RadioButton.module.css';

export default function RadioButton({ option, handleOptionChange, index }) {
    return (
        <li key={option}>
            <label htmlFor={`option-${index}`}>
                <input
                    type="radio"
                    id={`option-${index}`}
                    name="question-option"
                    value={option}
                    className="visually-hidden"
                    onChange={handleOptionChange}
                />
                <div className={classes.answer}>
                    <span className={classes.number}>{index + 1}</span>
                    <span className={classes.option}>{option}</span>
                </div>
            </label>
        </li>
    );
}
