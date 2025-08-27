import React,{ useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams } from "react-router-dom";
import Beadcrum from "../Components/Breadcrum/Breadcrum";
import ProductDisplay from "../Components/ProductDisplay/ProductDisplay";
import all_product from "../Components/Assets/all_product";
import DescriptionBox from "../Components/DescriptionBox/DescriptionBox";
import RelatedProduct from "../Components/RelatedProducts/RelatedProducts";

export default function Product(){

    //const {all_product}=useContext(ShopContext);
    const {Id}=useParams();
    
    const product=all_product.find((e)=>e.id===Number(Id));

    
    return(
        <div>
            
            <Beadcrum product={product}/>
            <ProductDisplay product={product}/>
            <DescriptionBox/>
            <RelatedProduct/>
        </div>
    );
}