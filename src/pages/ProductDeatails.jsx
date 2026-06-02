import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDeatails() {

    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(true);

    let { productId } = useParams();

    useEffect(() => {
        fetch(`http://localhost:3001/products/${productId}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            })
    }, [productId])

    if (loading) {
        return (
            <div className="product-details-container">
                <div className="text-center py-5">
                    <div className="loading-spinner mx-auto mb-3"></div>
                    <p>Loading product details...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="product-details-container">
            {product && product.id && (
                <div className="product-card">
                    <div className="product-card-header">
                        <h1>{product.title}</h1>
                        <Link to="/products" className="btn btn-sm btn-outline mt-3">
                            <i className="fas fa-arrow-left"></i> Back to Products
                        </Link>
                    </div>

                    <div className="product-image-container">
                        <img src={product.image} alt={product.title} />
                    </div>

                    <div className="product-info">
                        <div className="product-info-item">
                            <div className="product-info-item-label">
                                <i className="fas fa-dollar-sign"></i> Price
                            </div>
                            <div className="product-info-item-value">${product.price}</div>
                        </div>
                        <div className="product-info-item">
                            <div className="product-info-item-label">
                                <i className="fas fa-layer-group"></i> Category
                            </div>
                            <div className="product-info-item-value text-capitalize">{product.category}</div>
                        </div>
                        {product.rating && (
                            <>
                                <div className="product-info-item">
                                    <div className="product-info-item-label">
                                        <i className="fas fa-star"></i> Rating
                                    </div>
                                    <div className="product-info-item-value">
                                        {product.rating.rate} <span className="text-secondary fs-6">/ 5.0</span>
                                    </div>
                                </div>
                                <div className="product-info-item">
                                    <div className="product-info-item-label">
                                        <i className="fas fa-users"></i> Reviews
                                    </div>
                                    <div className="product-info-item-value">{product.rating.count}</div>
                                </div>
                            </>
                        )}
                    </div>

                    {product.description && (
                        <div className="product-description">
                            <h3 className="mb-3">Description</h3>
                            <p>{product.description}</p>
                        </div>
                    )}

                    <div className="mt-4 pt-3 border-top">
                        <Link to="/products" className="btn btn-primary">
                            <i className="fas fa-arrow-left"></i> Back to Products
                        </Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ProductDeatails;
