import illustration from '../../assets/images/Illustration1.png';
import Card from '../../components/Card/Card';
import Footer from '../../components/Footer/Footer';
import Logo from '../../components/Logo/Logo';
import Button from '../../components/Button/Button';
import Counter from '../../components/Counter/Counter';
import classes from './WelcomePage.module.css';

export default function WelcomePage() {
    return (
        <>
            <main className={classes.welcome}>
                <Logo />
                <img src={illustration} alt="illustration" className={classes.illustration} />
                <Card>
                    <header className={classes.header}>
                        <h1 className={classes.h1}>Добро пожаловать </h1>
                        <span className={classes.desc}>на викторину по странам и столицам!</span>
                    </header>
                    <Counter questionNumber={18} />
                    <Button btnText="Начать" />
                </Card>
            </main>
            <Footer />
        </>
    );
}
