import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import { Tooltip } from '@mui/material';


function Header() {

    const projectInfo = "The Resume Builder App allows users to input their personal details, education, skills, experience, and achievements, and instantly generate a well-formatted resume using customizable templates. It also includes features like real-time preview, easy editing, and export options (PDF/Word) to make the process smooth and efficient."

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'purple'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img width={'30px'} src="https://cdn-icons-png.flaticon.com/512/2666/2666421.png" alt="" />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to={'/'} className='text-light text-decoration-none fw-bolder'>rBuilder</Link>
          </Typography>
          <Tooltip title={projectInfo}>
            <Button color="inherit" className='fw-bolder'>About us</Button>
          </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header