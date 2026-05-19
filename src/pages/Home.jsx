import { Button, Link, Typography } from '@mui/material';
import heroImage from '../assets/home-hero.jpg';
import styles from './Home.module.css';

const Home = () => {
    return (
        <>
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
                <Button variant="contained">Shop now</Button>

            </div>
        </>
    );
}

export default Home;
