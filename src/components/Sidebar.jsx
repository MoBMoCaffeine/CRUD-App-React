import { Link } from 'react-router-dom';


function Sidebar() {
    return (
        <>
            <ul className="list-unstyled mt-4">
                <li>
                    <Link to={'/products'} className=''>All Products</Link>
                </li>
                <li>
                    <a href="#">All Categories</a>
                </li>
            </ul>
        </>
    );
}

export default Sidebar;