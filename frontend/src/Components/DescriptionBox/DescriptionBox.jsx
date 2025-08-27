import React from "react";
import "./DescriptionBox.css"
export default function DescriptionBox(){
    return(
        <div className="descriptionbox">
            <div className="descriptionbox-navigator">
                <div className="descriptionbox-nav-box">Description</div>
                <div className="descriptionbox-nav-box fade">Reviews(122)</div>
            </div>
            <div className="discriptionbox-description">
                <p>An e-commerce website is an online platform that facilitates  the buying and seling of products ofor services over the internet it serves as a virtual marketplace where businesses and indviduals can showcase their products interact with customer and conduct transactians without the need for a physical persence E-commerce websites have gained immense popuarity due to their converience accessibility and the global reach they offer</p>
                <p>E-commerce websites typically display products or services along with detailed description, images, prices,and any available variations (e.g. sizes,colors).Each product usally has its own dedcated page with relevant information  </p>
            </div>


        </div>
    );
}