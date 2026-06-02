import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

function CategoryProducts() {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCategoryProducts = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('http://localhost:3001/products');
            
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            
            const data = await response.json();
            const filteredProducts = data.filter(
                product => product.category.toLowerCase() === categoryName.toLowerCase()
            );
            
            setProducts(filteredProducts);
        } catch (err) {
            setError(err.message);
            Swal.fire('Error!', 'Failed to load products', 'error');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchCategoryProducts();
    }, [categoryName]);
    

    if (loading) {
        return (
            <div className="category-products-container">
                <div className="text-center py-5">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-muted">Loading {categoryName} products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="category-products-container">
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <i className="fas fa-exclamation-circle"></i>
                    <strong>Error!</strong> {error}
                    <button 
                        type="button" 
                        className="btn-close" 
                        onClick={() => setError(null)}
                    ></button>
                </div>
            </div>
        );
    }

    return (
        <div className="category-products-container">
            <div className="page-header">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <Link 
                            to="/categories" 
                            className="btn btn-outline-secondary btn-sm mb-3"
                        >
                            <i className="fas fa-arrow-left"></i> Back To Categories
                        </Link>
                        <h1 className="text-capitalize mb-1">
                            <i className="fas fa-layer-group text-primary"></i> {categoryName} Products
                        </h1>
                        <p className="text-muted mb-0">
                            Showing {products.length} product{products.length !== 1 ? 's' : ''}
                        </p>
                    </div>
                    <span className="badge bg-info fs-6">
                        <i className="fas fa-filter"></i> Category View
                    </span>
                </div>
            </div>

            {products.length > 0 ? (
                <div className="products-grid">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="product-image-wrapper">
                                <img 
                                    src={product.image} 
                                    alt={product.title}
                                    className="product-image"
                                />
                                <div className="product-overlay">
                                    <Link 
                                        to={`/products/${product.id}`}
                                        className="btn btn-primary btn-sm"
                                    >
                                        <i className="fas fa-eye"></i> View Details
                                    </Link>
                                </div>
                            </div>
                            
                            <div className="product-body">
                                <div className="product-category">
                                    <span className="badge bg-secondary text-capitalize">
                                        {product.category}
                                    </span>
                                </div>
                                
                                <h5 className="product-title">
                                    {product.title.length > 60 
                                        ? `${product.title.slice(0, 60)}...` 
                                        : product.title
                                    }
                                </h5>
                                
                                <div className="product-rating mb-2">
                                    <div className="stars">
                                        {renderStars(product.rating?.rate || 0)}
                                    </div>
                                    <span className="rating-text">
                                        {product.rating?.rate || 'N/A'} 
                                        <span className="text-muted"> ({product.rating?.count || 0} reviews)</span>
                                    </span>
                                </div>
                                
                                <div className="product-price mb-3">
                                    <span className="price-tag">${product.price.toFixed(2)}</span>
                                </div>
                                
                                <Link 
                                    to={`/products/${product.id}`}
                                    className="btn btn-primary w-100 btn-sm"
                                >
                                    <i className="fas fa-eye"></i> View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="alert alert-info text-center py-5">
                    <i className="fas fa-inbox fa-2x mb-3 d-block"></i>
                    <h5>No Products Found</h5>
                    <p className="text-muted mb-3">
                        There are no products in the <strong>{categoryName}</strong> category yet.
                    </p>
                    <Link to="/categories" className="btn btn-outline-primary">
                        <i className="fas fa-arrow-left"></i> Back to Categories
                    </Link>
                </div>
            )}
        </div>
    );
}

function renderStars(rating) {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars.push(
                <i key={i} className="fas fa-star text-warning"></i>
            );
        } else if (i === fullStars && hasHalfStar) {
            stars.push(
                <i key={i} className="fas fa-star-half-alt text-warning"></i>
            );
        } else {
            stars.push(
                <i key={i} className="far fa-star text-warning"></i>
            );
        }
    }
    return stars;
}

export default CategoryProducts;
