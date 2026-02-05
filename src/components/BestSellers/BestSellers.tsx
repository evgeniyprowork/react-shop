import {useEffect, useState} from "react";
import axios from "axios";
import {Link} from "react-router";

/*export type ProductType = {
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
};*/

export type ProductType = {
  id: number;
  title: string;
  description: string;

  brand: string;
  category: string;
  tags: string[];

  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  minimumOrderQuantity: number;

  availabilityStatus: "In Stock" | "Out of Stock" | "Low Stock";
  returnPolicy: string;
  warrantyInformation: string;
  shippingInformation: string;
  sku: string;

  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };

  images: string[];
  thumbnail: string;

  meta: {
    createdAt: string; // ISO
    updatedAt: string; // ISO
    barcode: string;
    qrCode: string;
  };

  reviews: {
    rating: number;
    comment: string;
    date: string; // ISO
    reviewerName: string;
    reviewerEmail?: string;
  }[];
};

export type ProductsResponse = {
  products: ProductType[];
  total: number;
  skip: number;
  limit: number;
};



export const BestSellers = () => {
  const [products, setProducts] = useState<ProductType[]>([])

  useEffect(() => {
    axios.get<ProductsResponse>('https://dummyjson.com/products')
      .then(res => {
        setProducts(res.data.products);
        console.log(res.data.products)
      })
      .catch(err => console.error(err))
  }, []);

    return (
        <section className="bestSeller">
          <h2>Best Sellers</h2>

          <div className="cards">{products.map(product => (
              <article className="card" key={product.id}>
                <img src={product.thumbnail} alt={product.title}/>
                <h4>{product.title}</h4>
                <p className="price">${product.price}</p>
                <Link to={`/product/${product.id}`}>Show more</Link>
              </article>
          ))}</div>
        </section>
    );
}