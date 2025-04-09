import { useEffect, useState } from 'react';
import flag from '@assets/images/flag.webp';
import Button from '@components/Button/Button';
import Card from '@components/Card/Card';
import classes from './StartQuizPage.module.css';
import Icon from '@components/Icon/Icon';

export default function StartQuizPage() {
    const [selectedOption, setSelectedOption] = useState(null);

    const questionsList = {
        question: 'Флаг какой страны изображен?',
        options: ['Камерун', 'Нигерия', 'Центрально-Африканская Республика', 'Гаити'],
        rightAnswer: 'Камерун',
    };

    useEffect(() => {
        const handleKeyDown = event => {
            const keyNumber = parseInt(event.key, 10);

            if (keyNumber >= 1 && keyNumber <= questionsList.options.length) {
                const selectedValue = questionsList.options[keyNumber - 1];
                setSelectedOption(selectedValue);

                const radioInput = document.querySelector(`input[name="question-option"][value="${selectedValue}"]`);

                if (radioInput) {
                    radioInput.click();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [questionsList.options]);

    const handleOptionChange = event => {
        setSelectedOption(event.target.value);
    };

    return (
        <>
            <main className={classes.questions}>
                <button className={classes.btn}>
                    <Icon
                        iconClass={classes.icon}
                        iconId="icon-close"
                        width="40"
                        height="40"
                        viewBox="0 0 40 40"
                        title="close"
                    />
                </button>
                <Card>
                    <header className={classes.header}>
                        <figure>
                            <img src={flag} alt="quiz-image" width={90} height={60} className={classes.quizImage} />
                            <figcaption className={classes.desc}>{questionsList.question}</figcaption>
                        </figure>
                    </header>
                    <form action="">
                        <ul className={classes.questionList}>
                            {questionsList.options.map((option, index) => (
                                <li key={option}>
                                    <label>
                                        <input
                                            type="radio"
                                            name="question-option"
                                            value={option}
                                            className="visually-hidden"
                                            onChange={handleOptionChange}
                                        />
                                        <div className={classes.answer}>
                                            <span className={classes.number}>{index + 1}</span>
                                            <span className={classes.option}>{option}</span>
                                        </div>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </form>
                    <div className={classes.submit}>
                        <div>
                            <Button btnText="Ответить" isDisabled={!selectedOption} />
                        </div>
                        <div className={classes.questionPos}>1 / 18</div>
                    </div>
                </Card>
            </main>
        </>
    );
}
