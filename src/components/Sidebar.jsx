import { Link } from 'react-router-dom';

function Sidebar() {
    return (
        <div className="sidebar sticky-top shadow-sm">
            <div className="sidebar-header">
                <h5 className="sidebar-title">
                    <i className="fas fa-bars"></i> Menu
                </h5>
            </div>

            <nav className="sidebar-nav">
                <ul className="nav-list">
                    <li className="nav-item">
                        <Link to={'/products'} className='nav-link'>
                            <i className="fas fa-cube nav-icon"></i>
                            <span className="nav-text">All Products</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to={'/products/add'} className='nav-link nav-link-success'>
                            <i className="fas fa-plus nav-icon"></i>
                            <span className="nav-text">Add Product</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to={'/categories'} className='nav-link'>
                            <i className="fas fa-layer-group nav-icon"></i>
                            <span className="nav-text">Categories</span>
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to={'/statistics'} className='nav-link'>
                            <i className="fas fa-chart-bar nav-icon"></i>
                            <span className="nav-text">Statistics</span>
                        </Link>
                    </li>
                </ul>
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-info">
                    <p className="info-text">
                        <i className="fas fa-info-circle"></i>
                        Product Manager v1.0
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;