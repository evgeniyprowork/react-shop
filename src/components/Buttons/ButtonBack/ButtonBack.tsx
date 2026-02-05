import {useNavigate} from "react-router";
import arrowBack from '../../../assets/img/arrowBack.svg';


export const ButtonBack = ()=> {
  const navigate = useNavigate();

  return (
    <button className="arrowBack" onClick={() => navigate(-1)}>
      <img src={arrowBack} alt="arrowBack" />
      Back to Best Seller
    </button>
  );
}