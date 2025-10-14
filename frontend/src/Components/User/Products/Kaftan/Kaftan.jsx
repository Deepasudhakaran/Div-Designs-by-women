import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { getproductlist } from '../../../../Services/UserApi';
import './Kaftan.css'
const Kaftan = () => {
    const [productList, setproductList] = useState([]);
      const navigate = useNavigate();
     
      const fetchProductList = async () => {
        try {
          const response = await getproductlist();
          let kaftanProduct = [];
          if (response && response.products) {
            
            kaftanProduct = response.products
          } else if (Array.isArray(response)) {
    
            kaftanProduct = response.product
          } else {
            console.error('Product list not available :', response);
          }
    
          const kaftan = kaftanProduct.filter(
            (product) => product.topCategory && product.topCategory.toLowerCase() === 'kaftan'
          );
    
          setproductList(kaftan);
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
         <h1 className='kaftan-header'>Kaftan</h1>
      <section class="kaftan-section">
        {productList.map((product) => (
          <div key={product._id} className="kaftan-card"
            onClick={() => handleCardClick(product._id)}
            style={{ cursor: 'pointer' }}>
            <img src={product.imageUrl} alt={product.title} />
            <h3>{product.brand}</h3>
            <p className="kaftan-price">From Rs. {product.price}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default Kaftan