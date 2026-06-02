import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg shadow-sm">
            <div className="container-fluid px-4">
                <Link className="navbar-brand fw-bold" to={"/"}>
                    <i className="fas fa-box text-primary"></i> Product Manager
                </Link>
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav" 
                    aria-controls="navbarNav" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to={"/"}>
                                <i className="fas fa-home"></i> Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to={"/products"}>
                                <i className="fas fa-list"></i> Products
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-success fw-bold" to={"/products/add"}>
                                <i className="fas fa-plus-circle"></i> Add Product
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;