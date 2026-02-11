import React from 'react'
import './ProductCard.css'
export default function ProductCard({name,price,image,children}) {
    // const name = props.name
    // const price = props.price alternative way 
    // const image = props.image
    // const {name,price,image,children} = props;
  return (
    
    <div className='card'>
    <img src={image} alt={name}  />
    <h3>{name}</h3> 
    <p>Price: {price}   </p>
    <br />
    {children}
    </div>
   
  );
}
