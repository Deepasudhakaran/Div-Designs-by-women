import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ProductDetails } from '../../../Services/AdminApi';

const AdminsideProductdetails = () => {
         const [mainImage, setMainImage] = useState("/images/dress1.jpg"); // default image
            const [productDetails, setProductDetails] = useState({});
            const { id } = useParams();
            const [quantity, setQuantity] = useState(1);
        
            const fetchProductDetails = async () => {
                try {
                    const response = await ProductDetails(id);
                    if (response && response.details) {
                        setProductDetails(response.details);
                        if (response.details.imageUrl) {
                            setMainImage(response.details.imageUrl); 
                        } else if (response.details.imageUrl2) {
                            setMainImage(response.details.imageUrl2); 
                        }
                    } else {
                        console.error("Details not available:", response);
                    }
                } catch (error) {
                    console.error("Error fetching product details:", error.message);
                }
            };
            useEffect(() => {
                fetchProductDetails();
            }, [id]);

  return (
    <div>
         <div className="product-page">
                <div className="image-section">
                    <img src={mainImage} alt="Product" className="main-image" />
                    <div className="thumbnail-row">

                        {productDetails.imageUrl && (
                            <img
                                src={productDetails.imageUrl}
                                alt="Thumbnail 1"
                                className={`thumbnail ${mainImage === productDetails.imageUrl ? "active" : ""}`}
                                onClick={() => setMainImage(productDetails.imageUrl)}
                            />
                        )}
                        {productDetails.imageUrl2 && (
                            <img
                                src={productDetails.imageUrl2}
                                alt="Thumbnail 2"
                                className={`thumbnail ${mainImage === productDetails.imageUrl2 ? "active" : ""}`}
                                onClick={() => setMainImage(productDetails.imageUrl2)}
                            />
                        )}
                    </div>
                </div>
                <div className="details-section">
                    <h4>WARDROBE BY DEEPU</h4>
                    <h2>{productDetails.title}</h2>
                    <p className="price">
                        <span className="old">Rs. {productDetails.price}</span> Rs. 2049.00{" "}
                        <span className="sale">Sale</span>
                    </p>
                    <p className="tax">Taxes included. Shipping calculated at checkout.</p>
                    <p className="label">Size</p>
                    <div className="size-options">
                        {["XS", "S", "M", "L", "XL", "2XL", "3XL"].map((size) => (
                            <button key={size} className="size-btn">
                                {size}
                            </button>
                        ))}
                    </div>
                    <p>
                        <span className="label">Color :</span>
                        <span > {productDetails.color}</span>
                    </p>
                    <p className="label">Quantity</p>
                    <div className="quantity-control">
                        <button onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}>
                            -
                        </button>
                        <span>{quantity}</span>
                        <button onClick={() => setQuantity(quantity + 1)}>+</button>
                    </div>

                    <ul className="shipping-info">
                        <li>📦 Dispatch in 8 Working Day's</li>
                        <li>⚡ Express Dispatch Available</li>
                    </ul>

                    <div className="measurements">
                        <p>Body measurements (Optional)</p>
                        <div className="measure-grid">
                            <input type="text" placeholder="Bust (inches)" />
                            <input type="text" placeholder="Waist (inches)" />
                            <input type="text" placeholder="Hip (inches)" />
                            <input type="text" placeholder="Length (inches)" />
                            <input type="text" placeholder="Sleeve Length (inches)" />
                        </div>
                    </div>

                    <button className="add-cart">Add to cart</button>
                    <button className="buy-now">Buy it now</button>

                    <div className="accordion">
                        <details>
                            <summary>
                                <i class="fa-solid fa-shirt"></i>
                                Material and Description</summary>
                            <div class="content">
                                <p>Material: Mul Cotton</p>
                                <p>Lining: Cotton</p>
                                <p>Print: Hand Embroidery</p>
                                <p>Cut: A-Line</p>
                                <p>Length: 48 inches</p>
                            </div>
                        </details>
                        <details>
                            <summary>
                                <i class="fa-solid fa-truck"></i>
                                Shipping</summary>
                            <p>Delivered within 7-10 business days.</p>
                        </details>
                        <details>
                            <summary>
                                <i class="fa-solid fa-rotate-left"></i>
                                Return and Replacement</summary>
                            <div class="content">
                                <p>Delivered within 7-10 business days.</p>
                                <h3>Returns:</h3>
                                <p>We regret to inform you that we do not offer a return
                                    option for any of our products. We encourage you to carefully
                                    review your order before making a purchase.</p>
                                <h3>Replacements:</h3>
                                <p>We provide replacement options for products that arrive damaged.
                                    If you receive a damaged item, please follow these steps:</p>
                                <ol>
                                    <li>
                                        <dl>
                                            <dt><b>Report the Issue :</b></dt>
                                            <dd>Contact our customer service team within 48 hours of receiving the damaged product.</dd>
                                        </dl>
                                    </li>
                                    <li>
                                        <dl>
                                            <dt><b>Assessment :</b></dt>
                                            <dd>Our team will review your report and the provided evidence to assess the damage.</dd>
                                        </dl>
                                    </li>
                                    <li>
                                        <dl>
                                            <dt><b>Replacement Approval: </b></dt>
                                            <dd>Once your claim is approved, we will arrange for a replacement of the damaged product. Please note that replacement requests are subject to product availability.</dd>
                                        </dl>
                                    </li>
                                </ol>
                            </div>
                        </details>
                        <details>
                            <summary>
                                <i class="fa-solid fa-bucket"></i>
                                Wash Care</summary>
                            <div class="content">
                                <p>Dry clean recommended for long-lasting shine.</p>
                            </div>
                        </details>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default AdminsideProductdetails