
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
function Products() {
    const [products, setProducts] = useState([]);

    const getAllProducts = () => {
        fetch('http://localhost:3000/products')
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
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/products/${product.id}`, {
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
        <>
            <h1 className="my-5">Products Page</h1>

            <Link to={'/products/add'} className="btn btn-sm btn-success">Add New Product</Link>
            <hr />

            <table className="table table-striped mt-5">
                <thead>
                    <tr>
                        <th scope="col" className="text-center">ID</th>
                        <th scope="col" className="text-center">Title</th>
                        <th scope="col" className="text-center">Price</th>
                        <th scope="col" className="text-center">Opeartions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <th scope="row" className="text-center">{product.id}</th>
                            <td className="text-center">{product.title.slice(0, 100)}...</td>
                            <td className="text-center">{product.price}$</td>
                            <td className="d-flex justify-content-start align-items-center text-center">
                                <button className="btn btn-sm btn-primary">Edit</button>
                                <span className="mx-2"></span>
                                <Link to={`/products/${product.id}`} className="btn btn-sm btn-info">View</Link>
                                <span className="mx-2"></span>
                                <button className="btn btn-sm btn-danger" onClick={() => deleteProduct(product)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default Products;