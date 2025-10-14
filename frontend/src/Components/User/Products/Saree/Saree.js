import React, { useState, useEffect } from 'react'
import './Saree.css'
import { getproductlist } from '../../../../Services/UserApi';
import { useNavigate } from 'react-router-dom';

const Saree = () => {
  const [productList, setproductList] = useState([]);
  const navigate = useNavigate();

  const fetchProductList = async () => {
    try {
      const response = await getproductlist();
      let sareeProducts = [];

      if (response && response.products) { 

        sareeProducts = response.products;
      } else if (Array.isArray(response)) {
        sareeProducts = response;
      } else {
        console.error('Product list not available :', response);
      }


      const sarees = sareeProducts.filter(
        (product) => product.topCategory && product.topCategory.toLowerCase() === 'saree'
      );

      setproductList(sarees);


    } catch (error) {
      console.error('Error fetching post list:', error.message);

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
      <h1 className='saree-header'>Sarees</h1>
      <section class="saree-section">
        {productList.map((product) => (
          <div key={product._id} className="saree-card"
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

export default Saree