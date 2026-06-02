import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddNewProduct() {
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        title: '',
        price: '',
        description: '',
        image: '',
        category: '',
        rating: {
            rate: '',
            count: ''
        }
    });

    const handleChange = (e) => {
        const { name, value, type } = e.target;

        setProduct({
            ...product,
            [name]: type === 'number'
                ? (value === '' ? '' : Number(value))
                : value
        });
    };
    const handleRatingChange = (e) => {
        const { name, value } = e.target;

        setProduct({
            ...product,
            rating: {
                ...product.rating,
                [name]: value === '' ? '' : Number(value)
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            ...product,
            price: Number(product.price),
            rating: {
                rate: Number(product.rating.rate),
                count: Number(product.rating.count)
            }
        };

        try {
            const response = await fetch(
                'http://localhost:3001/products',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(productData)
                }
            );

            await response.json();

            setProduct({
                title: '',
                price: '',
                description: '',
                image: '',
                category: '',
                rating: {
                    rate: '',
                    count: ''
                }
            });

            navigate('/products');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="form-container">
            <div className="page-header">
                <h1><i className="fas fa-plus-circle text-primary"></i> Add New Product</h1>
            </div>

            <div className="form-wrapper">
                <form onSubmit={handleSubmit}>
                    <div className="form-group mb-3">
                        <label htmlFor="ProductTitle" className="form-label">
                            <i className="fas fa-heading text-primary"></i> Product Title
                        </label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="ProductTitle"
                            placeholder="Enter product title"
                            value={product.title} 
                            onChange={handleChange} 
                            name="title"
                            required
                        />
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="ProductPrice" className="form-label">
                            <i className="fas fa-dollar-sign text-primary"></i> Price
                        </label>
                        <input 
                            type="number" 
                            className="form-control" 
                            id="ProductPrice"
                            placeholder="Enter price in USD"
                            min={0} 
                            step={0.01}
                            value={product.price} 
                            onChange={handleChange} 
                            name="price"
                            required
                        />
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="ProductDescription" className="form-label">
                            <i className="fas fa-align-left text-primary"></i> Description
                        </label>
                        <textarea 
                            className="form-control" 
                            id="ProductDescription" 
                            rows="4" 
                            placeholder="Enter product description"
                            value={product.description} 
                            onChange={handleChange} 
                            name="description"
                            required
                        ></textarea>
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="ProductImage" className="form-label">
                            <i className="fas fa-image text-primary"></i> Image URL
                        </label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="ProductImage"
                            placeholder="Enter product image URL"
                            value={product.image} 
                            onChange={handleChange} 
                            name="image"
                        />
                    </div>

                    <div className="form-group mb-3">
                        <label htmlFor="ProductCategory" className="form-label">
                            <i className="fas fa-layer-group text-primary"></i> Category
                        </label>
                        <input 
                            type="text" 
                            className="form-control" 
                            id="ProductCategory"
                            placeholder="Enter product category"
                            value={product.category} 
                            onChange={handleChange} 
                            name="category"
                            required
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <div className="form-group mb-3">
                                <label htmlFor="ProductRating" className="form-label">
                                    <i className="fas fa-star text-primary"></i> Rating
                                </label>
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    id="ProductRating"
                                    placeholder="0-5"
                                    min={0} 
                                    max={5} 
                                    step={0.1} 
                                    value={product.rating.rate} 
                                    onChange={handleRatingChange} 
                                    name="rate"
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group mb-3">
                                <label htmlFor="ProductRatingCount" className="form-label">
                                    <i className="fas fa-users text-primary"></i> Rating Count
                                </label>
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    id="ProductRatingCount"
                                    placeholder="Number of ratings"
                                    min={0} 
                                    value={product.rating.count} 
                                    onChange={handleRatingChange} 
                                    name="count"
                                />
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 mt-3">
                        <i className="fas fa-save"></i> Create Product
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AddNewProduct;