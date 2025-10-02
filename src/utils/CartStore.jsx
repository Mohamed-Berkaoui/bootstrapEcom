import PropTypes from "prop-types";
import { createContext, useState } from "react";

export const cartContext = createContext();
function CartStore({ children }) {
    const [cart,setCart]=useState([])
    console.log(cart)
  return (
    <cartContext.Provider value={{cart,setCart}} className="hello">
        {children}
    </cartContext.Provider>
  );
}
CartStore.propTypes={
    children:PropTypes.element
}

export default CartStore;
