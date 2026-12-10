import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const Products = () => {
    const [products,setProducts] =useState([])

    useEffect(()=> {
        const fetchData = async () => {
            const response = await fetch("https://dummyjson.com/products")
            const data = await response.json()
            setTimeout(()=> {
              setProducts(data.products)
              
            })
            setProducts(data.products)
        }
        fetchData()
    },[])

    console.log(products);
  return (
    <div>
      {
        products.map((product)=>{
          return <>
          <img src={product.thumbnail} alt="" />
          <h2>{product.title}</h2>
          <i>{product.price}</i>
          </>
        })
      }
    </div>

  )
}

export default Products