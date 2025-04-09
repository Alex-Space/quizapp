import classes from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={classes.footer}>
            Проект выполнен в рамках стажировки{' '}
            <a href="https://preax.ru/" target="_blank" rel="noopener noreferrer" className={classes.link}>
                PREAX
            </a>
        </footer>
    );
}
