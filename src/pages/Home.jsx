import { Button, Link, Typography } from '@mui/material';
import heroImage from '../assets/home-hero.jpg';
import styles from './Home.module.css';
import { useLinkClickHandler } from 'react-router';

const Home = () => {
    return (
        <div className={styles.container}>

            <div className={styles.imageSection}>
                <img
                    src={heroImage}
                    alt="App Hero"
                    className={styles.heroImage}
                />

                <Link
                    href="https://www.pexels.com"
                    className={styles.photoCredit}>
                    Photos provided by Pexels
                </Link>
            </div>

            <div className={styles.content}>
                <Typography
                    variant="h1"
                    gutterBottom
                    className={styles.heading}
                    sx={{
                        fontWeight: 'bold'
                    }}>
                    Welcome to Shopeeps
                </Typography>

                <Typography
                    variant="body1"
                    className={styles.subtext}>
                    Discover curated products, great prices,
                    and an effortless shopping experience.
                </Typography>

                <Button
                    variant="contained"
                    className={styles.ctaButton}
                    onClick={useLinkClickHandler('/shop')}>
                    Shop now
                </Button>
            </div>

        </div>
    );
}

export default Home;
