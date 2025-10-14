import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { getproductlist } from '../../../../Services/UserApi';
import './Coorders.css';

const CoOrders = () => {
     const [productList, setproductList] = useState([]);
      const navigate = useNavigate();
    
      const fetchProductList = async () => {
        try {
          const response = await getproductlist();
          let coOrderProducts =[]
    
          if (response && response.products) {
            // setproductList(response.products);
            coOrderProducts = response.products
          } else if (Array.isArray(response)) {
            // if API directly returns array
            // setproductList(response);
            coOrderProducts= response
          } else {
            console.error('Product list not available :', response);
          }



          const coOrders = coOrderProducts.filter(
            (product) => product.topCategory && product.topCategory.toLowerCase() === 'co-order'
          );
          setproductList(coOrders);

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
        <h1 className='co-header'>Co-Orders</h1>
      <section class="co-section">
        {productList.map((product) => (
          <div key={product._id} className="co-card"
            onClick={() => handleCardClick(product._id)}
            style={{ cursor: 'pointer' }}>
            <img src={product.imageUrl} alt={product.title} />
             <h3>{product.brand}</h3>
            <p className="co-price">From Rs. {product.price}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default CoOrders