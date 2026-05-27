import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { Link } from 'react-router';
import { useState } from 'react';

const NavBar = ({ cartCount }) => {
    const [value, setValue] = useState(0)

    const handleChange = (_, newValue) => {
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
                <Tab label="Home" component={Link} to="/" />
                <Tab label="Shop" component={Link} to="/shop" />
                <Tab label={"Cart" + (cartCount ? `(${cartCount})` : '')} component={Link} to="/cart" />
            </Tabs>
        </Box >
    );
}

export default NavBar;
