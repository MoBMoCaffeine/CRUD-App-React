import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-container">
            <div className="hero-content">
                <h1>Welcome to Product Manager</h1>
                <p>Manage your products with ease. Create, read, update, and delete products all in one place.</p>
                <div className="cta-buttons">
                    <Link to="/products" className="btn btn-primary">
                        <i className="fas fa-list m-1"></i>
                        View All Products
                    </Link>
                    <Link to="/products/add" className="btn btn-outline">
                        <i className="fas fa-plus m-1"></i>
                        Add New Product
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Home;