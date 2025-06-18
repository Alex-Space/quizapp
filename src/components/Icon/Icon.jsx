import classes from './Icon.module.css';

export default function Icon({ name, className }) {
    return (
        <svg className={`${classes.icon} ${className || ''}`}>
            <use href={`#icon-${name}`} />
        </svg>
    );
}
