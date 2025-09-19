import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";
////
import ReviewsPage from './ReviewsPage';
import ErrorPage from './ErrorPage';
import ReviewList from './ReviewList';
import ReviewForm from './ReviewForm';


const router = createBrowserRouter([
  {
    path: "/",
    element: <ReviewsPage/>,
    errorElement: <ErrorPage/>,
    // loader: rootLoader,
    // action: rootAction,
    children: [
      {
        index: true,
        element: <ReviewList/>,
      },
      {
        path: 'add',
        element: <ReviewForm/>,
      }
    ]
  }
]);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
