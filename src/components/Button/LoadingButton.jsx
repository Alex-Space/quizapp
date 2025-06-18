import Icon from '@components/Icon/Icon';
import Button from './Button';
import classes from './LoadingButton.module.css';

export default function LoadingButton({ 
    isLoading, 
    loadingText, 
    defaultText, 
    onClick, 
    isDisabled,
    className 
}) {
    function getBtnText() {
        if (isLoading) {
            return <Icon name="preloader" className={classes.preloader} />;
        }
        return loadingText || defaultText;
    }

    return (
        <Button
            btnText={getBtnText()}
            onClick={onClick}
            isDisabled={isDisabled || isLoading}
            className={className}
        />
    );
} 