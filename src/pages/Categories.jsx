import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCategories = () => {
        fetch('http://localhost:3001/products')
            .then(res => res.json())
            .then(data => {
                // Extract unique categories
                const uniqueCategories = [...new Set(data.map(product => product.category))];
                const categoriesWithCount = uniqueCategories.map(category => ({
                    name: category,
                    count: data.filter(p => p.category === category).length,
                    totalPrice: data
                        .filter(p => p.category === category)
                        .reduce((sum, p) => sum + p.price, 0)
                }));
                setCategories(categoriesWithCount);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
                Swal.fire('Error!', 'Failed to load categories', 'error');
            });
    };
    useEffect(() => {
        fetchCategories();
    }, []);


    if (loading) {
        return (
            <div className="container-fluid p-4">
                <div className="text-center py-5">
                    <div className="loading-spinner mx-auto mb-3"></div>
                    <p>Loading categories...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="categories-container">
            <div className="page-header">
                <h1><i className="fas fa-layer-group text-primary"></i> Categories</h1>
            </div>

            {categories.length > 0 ? (
                <div className="categories-grid">
                    {categories.map((category, index) => (
                        <div key={index} className="category-card">
                            <div className="category-icon">
                                <i className="fas fa-folder-open"></i>
                            </div>
                            <div className="category-info">
                                <h3 className="category-name text-capitalize">{category.name}</h3>
                                <div className="category-stats">
                                    <div className="stat-item">
                                        <span className="stat-label">Products:</span>
                                        <span className="stat-value badge bg-primary">{category.count}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Total Value:</span>
                                        <span className="stat-value badge bg-success">${category.totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="category-actions">
                                <Link 
                                    to={`/products/category/${category.name}`} 
                                    className="btn btn-sm btn-primary"
                                >
                                    <i className="fas fa-eye"></i> View Products
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="alert alert-info text-center py-5">
                    <i className="fas fa-info-circle"></i> No categories found
                </div>
            )}
        </div>
    );
}

export default Categories;
