import logo from '../../assets/img/logo.svg';
import cart from '../../assets/img/cart.svg';

export const Header = () => {
    return (
        <header className={'header'}>
          <img src={logo} alt="Logo" />
          <img src={cart} alt="Cart" />
        </header>
    );
}