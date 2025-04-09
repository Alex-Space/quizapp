import classes from './Button.module.css';
import { useKeyPress } from '@hooks/useKeyPress';

export default function Button({ btnText, isDisabled = false }) {
    const handleClick = () => {
        if (isDisabled) return;
        console.log('btn clicked');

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
