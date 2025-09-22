import React, { useEffect, useState } from 'react'
import './ProductDetails.css'
import { getProductDetails } from '../../../Services/UserApi';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
    const [mainImage, setMainImage] = useState("/images/dress1.jpg"); // default image
    const [productDetails, setProductDetails] = useState({});
    const thumbnails = [
        "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSHBa5IJ7N1dMo_TOVu1dtZKvxP3yW3aH_MRToZ0ZFB8LNWPH5LXbGezC01qqBfJxrhmJ_UrGTWVCwmFEdDK9AFsax_pdgVRJwo7l8W-rGECqpQTSmy0nqdYA",
        "/images/dress2.jpg",
        "/images/dress3.jpg",
        "/images/dress4.jpg",
        "/images/dress5.jpg",
    ];
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);

    const fetchProductDetails = async () => {
        try {
            const response = await getProductDetails(id);
            if (response && response.details) {
                setProductDetails(response.details);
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
                    <img src='https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSHBa5IJ7N1dMo_TOVu1dtZKvxP3yW3aH_MRToZ0ZFB8LNWPH5LXbGezC01qqBfJxrhmJ_UrGTWVCwmFEdDK9AFsax_pdgVRJwo7l8W-rGECqpQTSmy0nqdYA' alt="Product" className="main-image" />
                    <div className="thumbnail-row">
                        {thumbnails.map((thumb, i) => (
                            <img
                                key={i}
                                src={thumb}
                                alt="Thumbnail"
                                className={`thumbnail ${mainImage === thumb ? "active" : ""}`}
                                onClick={() => setMainImage(thumb)}
                            />
                        ))}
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

                    {/* SIZE SELECTION */}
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

                    {/* QUANTITY */}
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

export default ProductDetails