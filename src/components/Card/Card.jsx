import classes from './Card.module.css';

export default function Card({ children }) {
    return <article className={classes.card}>{children}</article>;
}
