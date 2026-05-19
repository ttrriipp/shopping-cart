import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useState } from 'react';
import { useLinkClickHandler } from 'react-router';

const NavBar = () => {
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Box sx={{
            borderBottom: 1,
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 10,
            backgroundColor: 'white'
        }}>
            <Tabs value={value} onChange={handleChange} >
                <Tab label="Home" onClick={useLinkClickHandler('/')} />
                <Tab label="Shop" onClick={useLinkClickHandler('/shop')} />
                <Tab label="Cart" onClick={useLinkClickHandler('/cart')} />
            </Tabs>
        </Box >
    );
}

export default NavBar;
