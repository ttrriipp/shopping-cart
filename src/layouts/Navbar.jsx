import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useLinkClickHandler } from 'react-router';

const NavBar = ({ value, cartCount }) => {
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
            <Tabs value={value} >
                <Tab label="Home" onClick={useLinkClickHandler('/')} />
                <Tab label="Shop" onClick={useLinkClickHandler('/shop')} />
                <Tab label={"Cart" + (cartCount ? `(${cartCount})` : '')} onClick={useLinkClickHandler('/cart')} />
            </Tabs>
        </Box >
    );
}

export default NavBar;
