import logo from '../../assets/images/logo.svg';
import classes from './Logo.module.css';

export default function Logo() {
    return (
        <aside className={classes.logoContainer}>
            <a href="#" className="logo">
                <img src={logo} alt="app-logo" />
            </a>
        </aside>
    );
}
