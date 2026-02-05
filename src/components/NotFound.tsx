import arrowBack from '../assets/img/arrowBack.svg';
import {Link} from "react-router";

export const NotFound = () => {

  return (
    <div>
      <h1>404</h1>
      <h3>Page not found</h3>
      <Link to={"/"}>
        <img src={arrowBack} alt="arrowBack" />
        Back to Homepage
      </Link>
    </div>
  )
}