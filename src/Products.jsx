import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const Products = () => {
    const [products,setProducts] =useState([])

    useEffect(()=> {
        const fetchData = async () => {
            const response = await fetch("https://dummyjson.com/products")
            const data = await response.json()
            setProducts(data.products)
        }
        fetchData()
    },[])

    console.log(products);
  return (
    <div>Products</div>
  )
}

export default Products