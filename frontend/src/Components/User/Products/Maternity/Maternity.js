import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { getproductlist } from '../../../../Services/UserApi';
import './Maternity.css';

const Maternity = () => {
  const [productList, setproductList] = useState([]);
  const navigate = useNavigate();
  const maternityProduct = [];
  const fetchProductList = async () => {
    try {
      const response = await getproductlist();
      let maternityProduct = [];
      if (response && response.products) {
        // setproductList(response.products);
        maternityProduct = response.products
      } else if (Array.isArray(response)) {

        // setproductList(response);
        maternityProduct = response.product
      } else {
        console.error('Product list not available :', response);
      }


      const maternity = maternityProduct.filter(
        (product) => product.topCategory && product.topCategory.toLowerCase() === 'maternity'
      );


      setproductList(maternity);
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
      <h1 className='maternity-header'>Maternity</h1>
      <section class="maternity-section">
        {productList.map((product) => (
          <div key={product._id} className="maternity-card"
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

export default Maternity