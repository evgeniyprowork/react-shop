import {useEffect, useState} from "react";
import type {ProductType} from "../BestSellers/BestSellers.tsx";
import axios from "axios";
import rating from '../../assets/img/rating.svg';
import cartWhite from '../../assets/img/cartWhite.svg';
import {useParams} from "react-router";
import {ButtonBack} from "../Buttons/ButtonBack/ButtonBack.tsx";
import {Reviews} from "../Reviews/Reviews.tsx";

export const Product = () => {
  const [product, setProduct] = useState<ProductType | null>(null)

  const {productId} = useParams();

  console.log('1')

  // Если внутри useEffect есть setState или запрос — нужен массив зависимостей.
  // Без второго аргумента useEffect выполняется после КАЖДОГО рендера.
  // setState → ререндер → useEffect → setState → бесконечный цикл.
  // [] означает: выполнить эффект один раз после первого рендера.
  // [] НЕ указывается в useEffect, когда эффект НЕ меняет state (например, логирование, document.title).
  useEffect(() => {
    console.log('2')
    axios.get<ProductType>(`https://dummyjson.com/products/${productId}`)
      .then(res => {
        setProduct(res.data)
        console.log(res.data)
      })
      .catch(err => console.log(err));
  }, [productId])

  // Иначе не будет грузится, можно юзать как Лоадер
  if (product === null ) {
    console.log('4')
    return (
      <h2>Loading🔘🔘🔘</h2>
    )
  }

  console.log('3') // Именно 3 а не 4, если не попадаем в 3 значит рендера не будет

  return (
    <div>
      {/*<div className="arrowBack">
        <Link to={"/"}>
          <img src={arrowBack} alt="arrowBack" />
          Back to Best Seller
        </Link>
      </div>*/}
      <ButtonBack />

      <div className="product">
        <img src={product.thumbnail} alt="" />
        <div className="info">
          <p className="title">{product.title}</p>
          <p className="price">$ {product.price}</p>
          <div className="rating">
            <p>Rating: {product.rating}</p>
            <img src={rating} alt="" />
          </div>
          <div className="category">
            <span>Category:</span>
            <p>{product.category}</p>
          </div>
          <p className="description">{product.description}</p>
          <button>
            <img src={cartWhite} alt="" />
            Add to cart
          </button>
        </div>
      </div>

      <Reviews />
    </div>
  )
}