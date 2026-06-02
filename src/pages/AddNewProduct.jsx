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
                'http://localhost:3000/products',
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
        <>
            <h1>Add New Product </h1>

            <form className="w-50 my-5 mx-auto shadow-sm p-4 rounded" onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="ProductTitle" className="form-label">Title</label>
                    <input type="text" className="form-control" id="ProductTitle"
                        placeholder="Enter product title"
                        aria-describedby="emailHelp" value={product.title} onChange={handleChange} name="title" />
                </div>
                <div className="mb-3">
                    <label htmlFor="ProductPrice" className="form-label">Price</label>
                    <input type="number" className="form-control" id="ProductPrice"
                        placeholder="Enter price in USD"
                        aria-describedby="emailHelp" min={0} value={product.price} onChange={handleChange} name="price" />
                </div>
                <div className="mb-3">
                    <label htmlFor="ProductDescription" className="form-label">Description</label>
                    <textarea className="form-control" id="ProductDescription" rows="3" placeholder="Enter product description"
                        value={product.description} onChange={handleChange} name="description"></textarea>
                </div>
                <div className="mb-3">
                    <label htmlFor="ProductImage" className="form-label">Image URL</label>
                    <input type="text" className="form-control" id="ProductImage"
                        placeholder="Enter product image URL"
                        aria-describedby="emailHelp" value={product.image} onChange={handleChange} name="image" />
                </div>
                <div className="mb-3">
                    <label htmlFor="ProductCategory" className="form-label">Category</label>
                    <input type="text" className="form-control" id="ProductCategory"
                        placeholder="Enter product category"
                        aria-describedby="emailHelp" value={product.category} onChange={handleChange} name="category" />
                </div>
                <div className="mb-3">
                    <label htmlFor="ProductRating" className="form-label">Rating</label>
                    <input type="number" className="form-control" id="ProductRating"
                        placeholder="Enter product rating (0-5)"
                        aria-describedby="emailHelp" min={0} max={5} step={0.1} value={product.rating.rate} onChange={handleRatingChange} name="rate" />
                </div>
                <div className="mb-3">
                    <label htmlFor="ProductRatingCount" className="form-label">Rating Count</label>
                    <input type="number" className="form-control" id="ProductRatingCount"
                        placeholder="Enter product rating count"
                        aria-describedby="emailHelp" min={0} value={product.rating.count} onChange={handleRatingChange} name="count" />
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </>
    )
}

export default AddNewProduct;