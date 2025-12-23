import { API_URL,totalProd } from "../constants.js";
import { useState, useEffect } from "react";
import { Pages } from "./Pages";
import { ProductsCard } from "./ProductsCard";
export const Pagination = () => {
  const [products, setProducts] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const start = pageSize * currentPage;
  const lastPage = Math.ceil(totalProd / pageSize);
  const fetchData = async () => {
    const data = await fetch(API_URL);
    const json = await data.json();
    setProducts(json.products);
  };
  useEffect(() => {
    fetchData();
    console.log("start",start,"pagesize",pageSize);
  }, [start]);
  return (
    <div>
      <ProductsCard products={products.slice(start, start +pageSize)} />
      <Pages setPageSize={setPageSize} setCurrentPage = {setCurrentPage} lastPage={lastPage} currentPage={currentPage}/>
    </div>
  );
};
