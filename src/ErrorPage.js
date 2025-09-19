import React from 'react';
import {Link} from "react-router-dom";
// import iconPath  from 'bootstrap-icons/bootstrap-icons.svg';

class ErrorPage extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
      return (

        <div className="p-5 mb-4 bg-body-tertiary rounded-3">
            <div className="container-fluid py-5">
                <h1 className="display-5 fw-bold">404 - Страница не найдена </h1>
                <p className="col-md-8 fs-4">Страница, которую Вы ищете, не может быть найдена.</p> 
                <p className="col-md-8 fs-4">Возможно, запрашиваемая Вами страница была перенесена или удалена. Также возможно, Вы допустили небольшую опечатку при вводе адреса. </p>
                <p className="col-md-8 fs-4">Переходите на главную страницу – там Вы также сможете найти много полезной информации</p>
                <Link to="/" className="btn btn-primary btn-lg" >
                    <svg className="bi pe-none" width="24" height="24"><use xlinkHref={("#house")}></use></svg>
                    <span className="ms-2">Главная</span>
                </Link>
            </div> 
        </div>
      )
    }
}

export default ErrorPage
