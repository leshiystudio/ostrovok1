import React from 'react';
import { useParams } from 'react-router-dom';
// import $ from 'jquery';
// import axios from 'axios';
import {Outlet, useLoaderData, useLocation} from "react-router-dom";
import AppTheme from "./shared-theme/AppTheme";
import ColorModeSelect from './shared-theme/ColorModeSelect';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { GoogleIcon, FacebookIcon, SitemarkIcon } from './CustomIcons';


const MainContainer = styled(Stack)(({ theme }) => ({
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

class ReviewsPage extends React.Component {
    constructor(props) {
      super(props);
    }
    render() {
      return (
        <AppTheme >
            <CssBaseline enableColorScheme />
            <MainContainer direction="column" justifyContent="space-between">
                <ColorModeSelect sx={{ position: 'fixed', top: '1rem', right: '1rem' }} />
                <div className="content-wrapper">
                    <SitemarkIcon/>
                    <h1>ReviewsPage</h1>
                    <Outlet/>
                </div>
            </MainContainer>
        </AppTheme>
      )
    }
}

export default ReviewsPage
