import { useKeyPress } from '@hooks/useKeyPress';
import classes from './Button.module.css';

export default function Button({ btnText, isDisabled = false, onClick }) {
    const handleClick = () => {
        if (isDisabled) return;

        onClick();

        const buttonElement = document.querySelector(`.${classes.btn}`);
        buttonElement.classList.add(classes.active);
        setTimeout(() => {
            buttonElement.classList.remove(classes.active);
        }, 150);
    };

    useKeyPress('Enter', () => {
        if (!isDisabled) {
            handleClick();
        }
    });

    return (
        <div className={classes.btnOuter}>
            <button
                type="button"
                className={classes.btn}
                onClick={handleClick}
                disabled={isDisabled}
                onKeyDown={e => e.key === 'Enter' && e.preventDefault()}
            >
                {btnText}
            </button>
            <span className={classes.keyHelper}>
                или нажми <strong className={classes.accent}>Enter ↵</strong>
            </span>
        </div>
    );
}
