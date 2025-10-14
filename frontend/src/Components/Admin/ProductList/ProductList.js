import React, { useEffect, useState } from 'react'
import './ProductList.css';
import { useNavigate } from 'react-router-dom';
import { getproducs } from '../../../Services/AdminApi';

const ProductList = () => {
  const [productList, setproductList] = useState([]);
  const navigate = useNavigate();

  const fetchProductList = async () => {
    try {
      const response = await getproducs();

      if (response && response.products) {
        setproductList(response.products);
      } else if (Array.isArray(response)) {
        setproductList(response);
      } else {
        console.error('Product list not available :', response);
      }
    } catch (error) {
      console.error('Error fetching post list:', error.message);

    }
  };
  useEffect(() => {
    fetchProductList()
  }, []);
  const handleCardClick = (id) => {
    navigate(`/productDetails/${id}`);
  };
  return (
    <div>
      <div className="main">
        <h1>All Products</h1>
        <table className='product-table'>
          <thead>
            <tr>
              <th>No </th>
              <th>Image</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {productList.map((product, index) => (
              <tr key={product._id}>
                <td>{index+1}</td>
                <td><img src={product.imageUrl} alt="" /></td>
                <td>{product.brand}</td>
                <td>{product.topCategory}</td>
                <td>{product.price}</td>
                <td>{product.quantity}</td>
                <td><button className="btn delete">DELETE</button>
                  <buuton className="btn details" onClick={() => handleCardClick(product._id)}>DETAILS</buuton></td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ProductList