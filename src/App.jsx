import "./App.css";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import {useState} from "react";

function App() {
const [search, setSearch]= useState("");
const filteredProducts= products.filter((product)=>
product.title.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
      <header className="header">
        <h1 className="title">Tech Store</h1>
        <p className="subtitle">Find the best gadgets at the best prices</p>
        <input
        className="search"
        type="text"
        placeholder="Search Product..."
        value={search}
        onChange={(e)=> setSearch(e.target.value)}/>
      </header>
      <main className="container">
      {
        filteredProducts.length === 0  ? <h2>No product found</h2>
        : filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        emoji={product.emoji}
        title={product.title}
        price={product.price}
        description={product.description}
        quantity={product.quantity}
      />
    ))
}
      </main>
      <footer className="footer">
      <p>© 2026 Tech Store. All Rights Reserved.</p>
      <p>Built with ❤️ using React</p>
      </footer>
    </>
  );
}

export default App;
