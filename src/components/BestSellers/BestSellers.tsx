import {useEffect, useState} from "react";
import axios from "axios";

export type Product = {
  _id: string;
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export const BestSellers = () => {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    axios.get('https://masterclass.kimitsu.it-incubator.io/api/products')
      .then((res) => {
        const products = res.data;
        setProducts(products)
      })
  }, []);

    return (
        <section className="bestSeller">
          <h2>Best Sellers</h2>

          <div className="cards">{products.map(product => (
              <article className="card" key={product.id}>
                <img src={product.image} alt={product.title}/>
                <h4>{product.title}</h4>
                <p className="price">${product.price}</p>
                <button>Show more</button>
              </article>
          ))}</div>
        </section>
    );
}