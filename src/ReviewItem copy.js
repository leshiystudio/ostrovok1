import React from 'react';
import { useParams } from 'react-router-dom';
// import $ from 'jquery';
// import axios from 'axios';
import MuiCard from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { Avatar, Paper, Stack, Rating, Divider, Chip, Icon, CardHeader, CardContent } from '@mui/material';
import { GoogleIcon, FacebookIcon, SitemarkIcon } from './CustomIcons';

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '650px',
  },
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));


const RateItem = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: 'left',
  color: theme.palette.text.secondary,
  padding: theme.spacing(2),
  lineHeight: '60px',
}));


class ReviewItem extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        r: props.review
      }
    }

    render() {
      return (
            <Card variant="outlined">
              <CardHeader
                avatar={
                  <Avatar aria-label="recipe">
                    ИП
                  </Avatar>
                }
                action={
                  <Rating name="read-only" value={3} readOnly />
                }
                title="Иван Петрочич"
                subheader="Сентябрь 14, 2025"
              />
              <CardContent>
                <RateItem elevation={1}>
                  <Typography variant="h6" color="warning" gutterBottom component="div">
                    Что было хорошо
                  </Typography>
                  <Divider></Divider>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Величественное здание царской постройки. Высоченные потолки. Самый центр города, круглосуточный ресепшн. Вкусные завтраки. Я в восторге.
                    Величественное здание царской постройки. Высоченные потолки. Самый центр города, круглосуточный ресепшн. Вкусные завтраки. Я в восторге.
                  </Typography>
                </RateItem>
                <RateItem elevation={1}>
                  <Typography variant="h6" color="success" gutterBottom component="div">
                    Что было плохо
                  </Typography>
                  <Divider></Divider>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Есть незначительные огрехи, но они не портят общего впечатления. так, из такого здания при должном ремонте можно спокойно сделать премиальный отель 5* люксовой сети типа Ritz или Mariott
                    Есть незначительные огрехи, но они не портят общего впечатления. так, из такого здания при должном ремонте можно спокойно сделать премиальный отель 5* люксовой сети типа Ritz или Mariott
                  </Typography>
                </RateItem>
              </CardContent>
            </Card>
      )
    }
}

export default ReviewItem
