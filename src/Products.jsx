import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const Products = () => {
    const [products,setProducts] =useState([])
    const [loading, setLoading] = useState(false);

    useEffect(()=> {
        const fetchData = async () => {
            const response = await fetch("https://dummyjson.com/products")
            const data = await response.json()
            setTimeout(()=> {
              setProducts(data.products)
              setLoading(false)
              
            },3000)
        }
        fetchData()
    },[])

    console.log(products);
if(loading)
   return (<h1>Loading...</h1>)
 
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