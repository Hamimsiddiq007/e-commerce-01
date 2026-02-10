/* eslint-disable react/prop-types */
import { ShopContext } from "./ShopContext";
import all_product from "../Components/Assets/all_product";

const ShopContextProvider = ({ children }) => {
  const contextValue = { all_product };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
