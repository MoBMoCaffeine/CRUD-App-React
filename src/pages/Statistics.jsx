import { useState, useEffect } from 'react';

function Statistics() {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalValue: 0,
        averagePrice: 0,
        categories: 0,
        highestPrice: 0,
        lowestPrice: 0,
        averageRating: 0
    });
    const [loading, setLoading] = useState(true);

    const fetchStatistics = () => {
        fetch('http://localhost:3001/products')
            .then(res => res.json())
            .then(data => {
                if (data.length === 0) {
                    setLoading(false);
                    return;
                }

                const uniqueCategories = [...new Set(data.map(p => p.category))].length;
                const totalValue = data.reduce((sum, p) => sum + p.price, 0);
                const prices = data.map(p => p.price);
                const ratings = data.filter(p => p.rating).map(p => p.rating.rate);

                setStats({
                    totalProducts: data.length,
                    totalValue: totalValue,
                    averagePrice: totalValue / data.length,
                    categories: uniqueCategories,
                    highestPrice: Math.max(...prices),
                    lowestPrice: Math.min(...prices),
                    averageRating: ratings.length > 0 
                        ? (ratings.reduce((sum, r) => sum + r, 0) / ratings.length).toFixed(1)
                        : 0
                });
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });
    };
    useEffect(() => {
        fetchStatistics();
    }, []);


    if (loading) {
        return (
            <div className="container-fluid p-4">
                <div className="text-center py-5">
                    <div className="loading-spinner mx-auto mb-3"></div>
                    <p>Loading statistics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="statistics-container">
            <div className="page-header">
                <h1><i className="fas fa-chart-bar text-primary"></i> Statistics</h1>
            </div>

            <div className="stats-grid">
                {/* Total Products */}
                <div className="stat-card stat-card-primary">
                    <div className="stat-icon">
                        <i className="fas fa-box"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Total Products</h3>
                        <p className="stat-value">{stats.totalProducts}</p>
                        <p className="stat-label">items in inventory</p>
                    </div>
                </div>

                {/* Total Value */}
                <div className="stat-card stat-card-success">
                    <div className="stat-icon">
                        <i className="fas fa-dollar-sign"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Total Value</h3>
                        <p className="stat-value">${stats.totalValue.toFixed(2)}</p>
                        <p className="stat-label">inventory worth</p>
                    </div>
                </div>

                {/* Average Price */}
                <div className="stat-card stat-card-info">
                    <div className="stat-icon">
                        <i className="fas fa-chart-pie"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Average Price</h3>
                        <p className="stat-value">${stats.averagePrice.toFixed(2)}</p>
                        <p className="stat-label">per product</p>
                    </div>
                </div>

                {/* Categories */}
                <div className="stat-card stat-card-warning">
                    <div className="stat-icon">
                        <i className="fas fa-layer-group"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Categories</h3>
                        <p className="stat-value">{stats.categories}</p>
                        <p className="stat-label">total categories</p>
                    </div>
                </div>

                {/* Highest Price */}
                <div className="stat-card stat-card-danger">
                    <div className="stat-icon">
                        <i className="fas fa-arrow-up"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Highest Price</h3>
                        <p className="stat-value">${stats.highestPrice.toFixed(2)}</p>
                        <p className="stat-label">max price</p>
                    </div>
                </div>

                {/* Lowest Price */}
                <div className="stat-card stat-card-secondary">
                    <div className="stat-icon">
                        <i className="fas fa-arrow-down"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Lowest Price</h3>
                        <p className="stat-value">${stats.lowestPrice.toFixed(2)}</p>
                        <p className="stat-label">min price</p>
                    </div>
                </div>

                {/* Average Rating */}
                <div className="stat-card stat-card-light">
                    <div className="stat-icon">
                        <i className="fas fa-star"></i>
                    </div>
                    <div className="stat-content">
                        <h3 className="stat-title">Average Rating</h3>
                        <p className="stat-value">{stats.averageRating}</p>
                        <p className="stat-label">out of 5</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Statistics;
