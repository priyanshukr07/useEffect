import React from "react";
import { useState } from "react";
import { useEffect } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try{
        const response = await fetch("https://dummyjson.com/productss");// second arg takes object { method, header, body}
        const data = await response.json();
        setTimeout(() => {
          setProducts(data.products);
        }, 1000);
      } catch {
        setError("Error fetching the products")
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  console.log(products);
  if (loading) return <h1>Loading...</h1>;
  if(error) return <h1>{error}</h1>

  return (
    <div>
      {products.map((product) => {
        return (
          <>
            <img src={product.thumbnail} alt="" />
            <h2>{product.title}</h2>
            <i>{product.price}</i>
          </>
        );
      })}
    </div>
  );
};

export default Products;
