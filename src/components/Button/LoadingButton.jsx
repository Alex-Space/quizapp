import Icon from '@components/Icon/Icon';
import { mobileWidth } from '@utils/constants';
import { useEffect, useState } from 'react';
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
    const [isMobile, setIsMobile] = useState(window.innerWidth <= mobileWidth);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= mobileWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    function getBtnText() {
        if (isLoading) {
            return <Icon name={isMobile ? "preloader-mobile" : "preloader"} className={classes.preloader} />;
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