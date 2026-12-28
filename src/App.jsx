import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Product from "./Pages/Product";
import Contact from "./Pages/Contact";
import NotFound from "./Pages/NotFound";
import Layout from "./Layout";
import ProductDetail from "./Pages/ProductDetail";

function App() {

  return (
    <div className="flex flex-col">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ProductDetail" element={<ProductDetail />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/product" element={<Product />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
