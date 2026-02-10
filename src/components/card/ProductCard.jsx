import React from 'react'
import './ProductCard.css'
export default function ProductCard(props) {
    const name = props.name
    const price = props.price
    const image = props.image
  return (
    
    <div className='card'>
    <img src={image} alt={name}  />
    <h3>{name}</h3> 
    <p>Price: {price}   </p>
    </div>
   
  );
}
