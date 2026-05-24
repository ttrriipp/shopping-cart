import { Button, Link, Typography } from '@mui/material';
import heroImage from '../assets/home-hero.jpg';
import styles from './Home.module.css';
import { useLinkClickHandler } from 'react-router';

const Home = () => {
    return (
        <div className={styles.container}>
            <div>
                <img src={heroImage} alt="App Hero Image" className={styles.heroImage} />
                <Link href="https://www.pexels.com">Photos provided by Pexels</Link>
            </div>
            <div>
                <Typography variant="h1" gutterBottom sx={{
                    fontWeight: 'bold'
                }}>
                    Welcome to Shopeeps
                </Typography>
                <Button
                    variant="contained"
                    onClick={useLinkClickHandler('/shop')}
                >Shop now</Button>
            </div>
        </div>
    );
}

export default Home;
