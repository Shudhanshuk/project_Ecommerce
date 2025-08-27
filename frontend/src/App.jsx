

import './App.css'
import React from 'react';
import Navbar from './Components/Navbar/Navbar'
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignUp from "./Pages/LoginSignUp"
import Footer from './Components/Footer/Footer';
 import men_banner   from "./Components/Assets/banner_mens.png"
import women_banner from "./Components/Assets/banner_women.png"
import kid_banner from "./Components/Assets/banner_kids.png" 
import ShopContextProvider from './Context/ShopContext';


function App() {
 
  

  return (
    <>
    <ShopContextProvider>
    <BrowserRouter>
    
    <Navbar/>
    <Routes>
      <Route path="/"element={<Shop/>}/>
      <Route path="/Mens"element={<ShopCategory  banner={men_banner} category="men"/>}/>
      <Route path="/Women"element={<ShopCategory banner={women_banner} category="women"/>}/>
      <Route path="/Kids"element={<ShopCategory  banner={kid_banner} category="kid"/>}/>
      <Route path="/Product" element={<Product/>}>
        <Route path='/ProductId' element={<Product/>}/>
        <Route path='/Product/:Id' element={<Product/>}/>
      </Route>
      
      <Route path="/Cart"element={<Cart/>}/>
      <Route path="/login"element={<LoginSignUp/>}/>
    </Routes>
    <Footer/>

    </BrowserRouter>
    </ShopContextProvider>
    
   
    </>
  );
}

export default App
