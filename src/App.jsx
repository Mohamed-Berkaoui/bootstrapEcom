import { useState } from "react";
import "./App.css";
import Navigator from "./components/Navigator";
import ProductsList from "./components/ProductsList";
import CartStore from "./utils/CartStore";
import CartDisplay from "./components/CartDisplay";
function App() {
  const [search, setSearch] = useState("");
  const [isCartOpen,setIsCartOpen]=useState(false)
  return (
      <CartStore>
      <Navigator setSearch={setSearch} setIsCartOpen={setIsCartOpen}/>
      <ProductsList search={search}></ProductsList>
      <CartDisplay isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
   </CartStore>
  );
}

export default App;
