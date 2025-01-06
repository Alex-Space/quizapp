import { useEffect, useRef, useState } from 'react';
import classes from './Button.module.css';
import classNames from 'classnames';

export default function Button({ btnText, isDisabled = false }) {
    const [isPressed, setIsPressed] = useState(false);
    const buttonRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = event => {
            if (event.key === 'Enter' && !isDisabled) {
                setIsPressed(true);
                buttonRef.current.click();
                setTimeout(() => setIsPressed(false), 100);
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
	}, [isDisabled]);
	
	const btnClass = classNames({
		[classes.btn]: true,
		[classes.pressed]: isPressed,
		[classes.disabled]: isDisabled,
	});

    return (
        <section className={classes.btnOuter}>
            <button
                type="button"
                className={btnClass}
                ref={buttonRef}
				onClick={() => console.log('btn clicked')}
				disabled={isDisabled}
            >
                {btnText}
            </button>
            <span className={classes.keyHelper}>
                или нажми <strong className={classes.accent}>Enter ↵</strong>
            </span>
        </section>
    );
}
