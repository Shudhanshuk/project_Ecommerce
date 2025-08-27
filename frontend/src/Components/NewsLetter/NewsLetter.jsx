import "./NewsLetter.css"

export default function NewsLetter(){
    return(
        < div className="newsletter">
            <h1>Get Exculusive Offers On Your Email</h1>
            <p>Subscribe to our newletter and stay updated</p>
            <div>
                <input type="email" placeholder="Your email id"/>
                <button>Subscribe</button>
            </div>


        </div>
    );
}