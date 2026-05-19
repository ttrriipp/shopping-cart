import Stack from '@mui/material/Stack';
import styles from './App.module.css';
import NavBar from './layouts/Navbar'
import { Outlet } from "react-router";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

function App() {

    return (
        <Stack className={styles.layout}>
            <NavBar />
            <Outlet />
        </Stack>
    )
}

export default App
