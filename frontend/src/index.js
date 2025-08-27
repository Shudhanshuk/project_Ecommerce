import React from "react";
import reactDom from "react-dom/client"
import "./index.css"
import App from "./App";
import ShopContextProvider from "./Context/ShopContext";

const root= reactDom.createRoot(document.getElementById("root"));
root.render(
    <ShopContextProvider>
        <App/>  
    </ShopContextProvider>
   
);