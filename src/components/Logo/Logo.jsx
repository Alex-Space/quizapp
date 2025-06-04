import logo from '@assets/images/logo.svg';
import classes from './Logo.module.css';

export default function Logo() {
    return (
        <header className={classes.logoContainer}>
            <a href="#" className={classes.logo}>
                <img src={logo} alt="app-logo" width="179" height="48" />
            </a>
        </header>
    );
}
