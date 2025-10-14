import React from 'react'
import './Addproduct.css'
import { useFormik } from 'formik';
import * as Yup from 'yup'
import { toast, ToastContainer } from 'react-toastify';
import { addProduct } from '../../../Services/AdminApi';


const validationSchema = Yup.object().shape({
    imageUrl: Yup.string()
        .required("name is required"),
    imageUrl2: Yup.string()
        .required("name is required"),
    brand: Yup.string()
        .required("brand is required"),
    title: Yup.string()
        .required("title is required"),
    color: Yup.string()
        .required("color is required"),
    quantity: Yup.number()
        .required("quantity is required"),
    price: Yup.number()
        .required("price is required"),
    discountedPrice: Yup.number()
        .required("discountedPriceis required"),
    discountPercentage: Yup.number()
        .required("discountPercentage is required"),
    topCategory: Yup.string()
        .required("topCategory is required"),
    description: Yup.string()
        .required("descriptionis required"),
    sizeS: Yup.number()
        .required("sizeS is required"),
    sizeM: Yup.number()
        .required("sizeM is required"),
    sizeL: Yup.number()
        .required("sizeL is required"),
})
const Addproduct = () => {
    const formik = useFormik({
        initialValues: {
            imageUrl: "",
            imageUrl2: "",
            brand: "",
            title: "",
            color: "",
            quantity: "",
            price: "",
            discountedPrice: "",
            discountPercentage: "",
            topCategory: "",
            description: "",
            sizeS: "",
            sizeM: "",
            sizeL: "",
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                await addProduct(values);
                console.log('Successfully Added products');
                toast.success('Successfully Added');

            } catch (error) {
                console.error('Error for product adding:', error.message);
                toast.error('error adding in')

            }
        },

    });

    return (
        <div>
            <div className="add-product-container">
                <h1>Add New Product</h1>
                <form className="product-form" onSubmit={formik.handleSubmit}>
                    <input
                        type="text"
                        name="imageUrl"
                        placeholder="Image URL"
                        value={formik.values.imageUrl}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    {formik.touched.imageUrl && formik.errors.imageUrl && (
                        <div className="error-message">{formik.errors.imageUrl}</div>
                    )}

                    <input
                        type="text"
                        name="imageUrl2"
                        placeholder="Image URL"
                        value={formik.values.imageUrl2}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    {formik.touched.imageUrl2 && formik.errors.imageUrl2 && (
                        <div className="error-message">{formik.errors.imageUrl2}</div>
                    )}

                    <div className="row">
                        <input
                            type="text"
                            name="brand"
                            placeholder="Brand"
                            value={formik.values.brand}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.brand && formik.errors.brand && (
                            <div className="error-message">{formik.errors.brand}</div>
                        )}

                        <input
                            type="text"
                            name="title"
                            placeholder="Title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.title && formik.errors.title && (
                            <div className="error-message">{formik.errors.title}</div>
                        )}
                    </div>

                    <div className="row">
                        <input
                            type="text"
                            name="color"
                            placeholder="Color"
                            value={formik.values.color}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.color && formik.errors.color && (
                            <div className="error-message">{formik.errors.color}</div>
                        )}
                        <input
                            type="number"
                            name="quantity"
                            placeholder="Quantity"
                            value={formik.values.quantity}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.quantity && formik.errors.quantity && (
                            <div className="error-message">{formik.errors.quantity}</div>
                        )}
                    </div>

                    <div className="row">
                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            value={formik.values.price}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.price && formik.errors.price && (
                            <div className="error-message">{formik.errors.price}</div>
                        )}

                        <input
                            type="number"
                            name="discountedPrice"
                            placeholder="Discounted Price"
                            value={formik.values.discountedPrice}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.discountedPrice && formik.errors.discountedPrice && (
                            <div className="error-message">{formik.errors.discountedPrice}</div>
                        )}

                        <input
                            type="number"
                            name="discountPercentage"
                            placeholder="Discount Percentage"
                            value={formik.values.discountPercentage}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.discountPercentage && formik.errors.discountPercentage && (
                            <div className="error-message">{formik.errors.discountPercentage}</div>
                        )}
                    </div>

                    <div className="row">
                        <select
                            name="topCategory"
                            value={formik.values.topCategory}
                            onChange={formik.handleChange}
                        >
                            <option value="">Dree Category</option>
                            <option value="saree">Saree</option>
                            <option value="maternity">Maternity</option>
                            <option value="co-order">Co-orders</option>
                            <option value="kurta">Kurta</option>
                            <option value="tops">tops</option>
                            <option value="frock">Frock</option>
                        </select>
                        {formik.touched.topCategory && formik.errors.topCategory && (
                            <div className="error-message">{formik.errors.topCategory}</div>
                        )}

                        {/* <label>secondCategory</label>
                        <select
                            name="secondCategory"
                            value={formik.values.secondCategory}
                            onChange={formik.handleChange}
                        >
                            <option value="">Second Level Category</option>
                            <option value="Men">Men</option>
                            <option value="Women">Women</option>
                            <option value="Kids">Kids</option>
                        </select>
                        {formik.touched.secondCategory && formik.errors.secondCategory && (
                            <div className="error-message">{formik.errors.secondCategory}</div>
                        )}

                        <label>thirdCategory</label>
                        <select
                            name="thirdCategory"
                            value={formik.values.thirdCategory}
                            onChange={formik.handleChange}
                        >
                            <option value="">Third Level Category</option>
                            <option value="Shirts">Shirts</option>
                            <option value="Jeans">Jeans</option>
                            <option value="Jackets">Jackets</option>
                        </select>
                        {formik.touched.thirdCategory && formik.errors.thirdCategory && (
                            <div className="error-message">{formik.errors.thirdCategory}</div>
                        )} */}
                    </div>

                    <textarea
                        name="description"
                        placeholder="Description"
                        rows="3"
                        value={formik.values.description}
                        onChange={formik.handleChange}
                    ></textarea>
                    {formik.touched.description && formik.errors.description && (
                        <div className="error-message">{formik.errors.description}</div>
                    )}


                    <div className="row">
                        <input
                            type="number"
                            name="sizeS"
                            placeholder="Size S Quantity"
                            value={formik.values.sizeS}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.sizeS && formik.errors.sizeS && (
                            <div className="error-message">{formik.errors.sizeS}</div>
                        )}
                        <label></label>
                        <input
                            type="number"
                            name="sizeM"
                            placeholder="Size M Quantity"
                            value={formik.values.sizeM}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.sizeM && formik.errors.sizeM && (
                            <div className="error-message">{formik.errors.sizeM}</div>
                        )}
                        <input
                            type="number"
                            name="sizeL"
                            placeholder="Size L Quantity"
                            value={formik.values.sizeL}
                            onChange={formik.handleChange}
                        />
                        {formik.touched.sizeL && formik.errors.sizeL && (
                            <div className="error-message">{formik.errors.sizeL}</div>
                        )}
                    </div>
                    <button type="submit" className="submit-btn">
                        Add Product
                    </button>
                </form>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Addproduct