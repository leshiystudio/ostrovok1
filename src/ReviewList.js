import React from 'react';
import { useParams } from 'react-router-dom';
// import $ from 'jquery';
// import axios from 'axios';
import ReviewItem from './ReviewItem';
import Masonry from '@mui/lab/Masonry';
import useMediaQuery from '@mui/material/useMediaQuery';

function getRandomInt(max) {
  return Math.floor(Math.random() * max)+1;
}
function randomDate(from, to) {
  return new Date(
    from.getTime() +
      Math.random() * (to.getTime() - from.getTime()),
  );
}

class ReviewList extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        reviews: null
      }
    }
    async componentDidMount() {
        let r = [];
        for(let i=0;i<getRandomInt(20);i++){
            r.push(
                {
                    key:i,
                    name:'Иван Петров',
                    rating:getRandomInt(5),
                    ratePositive:'Величественное здание царской постройки. Высоченные потолки. Самый центр города, круглосуточный ресепшн. Вкусные завтраки. Я в восторге.'.repeat(getRandomInt(5)),
                    rateNegative:'Есть незначительные огрехи, но они не портят общего впечатления. так, из такого здания при должном ремонте можно спокойно сделать премиальный отель 5* люксовой сети типа Ritz или Mariott'.repeat(getRandomInt(5)),
                    date:'2025-09-14'
                }
            )
        }
        console.log(r);
        this.setState({ reviews: r });
    }
    renderReviewList(){
        const reviews = this.state.reviews;
        // console.log(events);
        let r = [];
        if(reviews !== null && reviews.length>0){
            r = reviews.map((review,i)=>{
              // console.log(review,i)
                return (<ReviewItem key={review.key} review={review}/>)
            })
        } 
        return r;
    }    
    render() {
      const reviews = this.state.reviews;
      return (
        <Masonry columns={4} spacing={2} sequential>
          {reviews?this.renderReviewList():''}
        </Masonry>
      )
    }
}

export default ReviewList
