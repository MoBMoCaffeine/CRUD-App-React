import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


function ProductDeatails() {

    const [product, setProduct] = useState([]);

    let {productId} = useParams();

    useEffect(() => {
        fetch(`http://localhost:3000/products/${productId}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.log(err))
    }, [])

    return (
        <>
            {product && (
                <div className="container my-5">
                    <h1 className="mb-4">{product.title}</h1>
                    <p className="mb-3">{product.description}</p>
                    <h4 className="mb-3">Price: {product.price}$</h4>
                    <img src={product.image} alt={product.title} className="img-fluid" />
                </div>
            )}
        </>
    )
}

export default ProductDeatails;
