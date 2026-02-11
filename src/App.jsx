import React from 'react'
import ProductCard from './components/card/ProductCard'

export default function () {
  const device =[{

    name: "Macbook Pro",
    price: "$1299",
    image: "./macbook.jpg",

  },
  {
    name: "iPhone 15",
    price: "$999",
    image: "./iphone15.jpg",
  },
{
  name: "iPad Pro",
  price: "$799",
  image: "./ipad.jpg"
}]
  return (
    <div>
      <h2>product list</h2>
      {
        device.map((l,i) => (
           <ProductCard image={l.image} name={l.name} price={l.price} key={i}>
</ProductCard>
        ))}
        
    </div>
  );
}
     
       {/* <ProductCard image={device[1].image} name={device[1].name} price={device[1].price} />
        <ProductCard image={device[2].image} name={device[2].name} price={device[2].price} /> */}