import { useState, useEffect } from "react";
export const ProductsCard = ({ products }) => {
  useEffect(() => {
    console.log("prod",products);
  }, [products]);
  return (
    <div className="cardParent">
      {products.map((p) => (
        <div className="card" key={p.id}>
          <img src={p.images[0]} alt={p.title} />
          <label>{p.title}</label>
        </div>
      ))}
    </div>
  );
};
