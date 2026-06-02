import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

function Products() {
    const [products, setProducts] = useState([]);

    const getAllProducts = () => {
        fetch('http://localhost:3001/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err))
    }

    useEffect(() => {
        getAllProducts();
    }, [])

    const deleteProduct = (product) => {
        Swal.fire({
            title: 'Are you sure?',
            text: `You won't be able to revert this product:\n ${product.title}!`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#dc2626',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3001/products/${product.id}`, {
                    method: 'DELETE'
                })
                    .then(res => {
                        if (res.ok) {
                            getAllProducts();
                        }
                    })
                    .catch(err => console.log(err));

                Swal.fire(
                    'Deleted!',
                    'Your product has been deleted.',
                    'success'
                )
            }
            else if (result.isDenied) {
                Swal.fire('Changes are not saved', '', 'info')
            }
            else {
                Swal.fire('Cancelled!', 'Your product is safe :)', 'info')
            }
        })
    }

    return (
        <div className="products-container">
            <div className="page-header">
                <h1>Products Management</h1>
            </div>

            <div className="actions-bar">
                <Link to={'/products/add'} className="btn btn-success">
                    <i className="fas fa-plus"></i>
                    Add New Product
                </Link>
            </div>

            <div className="table-wrapper">
                <table className="table table-hover mb-0">
                    <thead>
                        <tr>
                            <th scope="col" className="text-center">
                                <i className="fas fa-hashtag"></i> ID
                            </th>
                            <th scope="col">
                                <i className="fas fa-box"></i> Product Name
                            </th>
                            <th scope="col" className="text-center">
                                <i className="fas fa-tag"></i> Price
                            </th>
                            <th scope="col" className="text-center">
                                <i className="fas fa-cogs"></i> Operations
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? (
                            products.map(product => (
                                <tr key={product.id}>
                                    <th scope="row" className="text-center text-muted">{product.id}</th>
                                    <td className="fw-500">{product.title.slice(0, 50)}</td>
                                    <td className="text-center">
                                        <span className="badge bg-success fs-6">${product.price}</span>
                                    </td>
                                    <td>
                                        <div className="actions-cell">
                                            <Link to={`/products/${product.id}/edit`} className="btn btn-sm btn-primary">
                                                <i className="fas fa-edit"></i> Edit
                                            </Link>
                                            <Link to={`/products/${product.id}`} className="btn btn-sm btn-info">
                                                <i className="fas fa-eye"></i> View
                                            </Link>
                                            <button className="btn btn-sm btn-danger" onClick={() => deleteProduct(product)}>
                                                <i className="fas fa-trash"></i> Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center py-4">
                                    <p className="text-muted mb-0">No products found. Create your first product now!</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Products;