import React, { useEffect, useState } from 'react'
import { getproductlist } from '../../../../Services/UserApi';
import { useNavigate } from 'react-router-dom';

const NewLaunches = () => {
  const [productList, setproductList] = useState([]);
  const navigate = useNavigate();

  const fetchProductList = async () => {
    try {
      const response = await getproductlist();

      let products = [];

      if (response && response.products) {
        products = response.products;
      } else if (Array.isArray(response)) {
        products = response;
      } else {
        console.error('Product list not available:', response);
        return;
      }
      const latestProducts = products.slice(-8).reverse(); // reverse to show newest first
      setproductList(latestProducts);

    } catch (error) {
      console.error('Error fetching product list:', error.message);
    }
  };
  useEffect(() => {
    fetchProductList()
  }, []);
  const handleCardClick = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <div>

      <h1 className='best-header'>New Launches</h1>
      <section class="best-section">
        {productList.map((product) => (
          <div key={product._id} className="best-card"
            onClick={() => handleCardClick(product._id)}
            style={{ cursor: 'pointer' }}>
            <img src={product.imageUrl} alt={product.title} />
            <h3>{product.brand}</h3>
            <p className="price">From Rs. {product.price}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default NewLaunches






