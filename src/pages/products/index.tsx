import React from "react";
import Products from "@/components/Products/Products";
import NavBar from "@/components/NavBar/NavBar";

const ProductsPage: React.FC = () => {
  return (
    <div>
      <NavBar/>
      <Products />
    </div>
  );
};

export default ProductsPage;
