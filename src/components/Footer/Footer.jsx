import classes from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={classes.footer}>
            Проект викторины разработал {' '}
            <a href="https://github.com/Alex-Space" target="_blank" rel="noopener noreferrer" className={classes.link}>
                Alex Space
            </a>
        </footer>
    );
}
