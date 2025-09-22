import React from 'react'
import './Login.css'
import { useFormik } from 'formik';
import { userLogin } from '../../../Services/UserApi';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

const validationSchema = Yup.object().shape({
    userName: Yup.string()
        .required("name is required")
        .min(4, 'Username mustbe at least 4 characters')
        .max(15, 'username cannot be more than 15 characters'),
    password: Yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
});

const Login = () => {
    const navigate = useNavigate(); // ✅ fixed

    const formik = useFormik({
        initialValues: {
            userName: '',
            password: '',
        },
        validationSchema,
        onSubmit: async (userData) => {
            try {
                const data = await userLogin(userData);

                if (data.status === true) {   
                    toast.success(data.message); 
                    navigate('/');
                } else {
                    toast.error(data.message || 'Login failed'); 
                }
            } catch (error) {
                console.log('Error logging in :', error.message);
                toast.error('Error logging in');
            }
        },
    });
    return (
        <div className='logincontainer'>
            <div className='login-box '>
                <div className='loginform-section'>
                    <form onSubmit={formik.handleSubmit}>
                        <h2 className='loginheader'>Login Page</h2>

                        <label>Uername :</label>
                        <input
                            type="text"
                            name='userName'
                            placeholder='enter the username'
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.userName && formik.errors.userName && <div className="error-message">{formik.errors.userName}</div>}

                        <label>Password :</label>
                        <input
                            placeholder='******** '
                            type="password"
                            name="password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.password && formik.errors.password && <div className="error-message">{formik.errors.password}</div>}

                        <button type='submit' className='login-btn'>submit</button>
                        <p className="signup-link">
                            Don't have an account? <a href="register">Register</a>
                        </p>
                    </form>
                </div>
                <ToastContainer />
            </div>
        </div>
    )
}

export default Login