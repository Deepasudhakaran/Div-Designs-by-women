

import React from 'react'
import './register.css'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import { userSignup } from '../../../Services/UserApi';
import * as Yup from 'yup'
import { toast, ToastContainer } from 'react-toastify';

const validationSchema = Yup.object().shape({
  userName: Yup.string()
    .required("name is required")
    .min(4, 'Username mustbe at least 4 characters')
    .max(15, 'username cannot be more than 15 characters'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  password: Yup.string()
    .required('Password is required')
    .matches(
      /^(?=.*[!@#$%^&*(),.?":{}|<>])(?=.*[0-9].*[0-9].*[0-9].*[0-9])/,
      'Password must contain at least one special character and at least four numbers'
    )
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: Yup.string().oneOf(
    [Yup.ref('password'), null],
    'Passwords must match'
  )
  .required('Password is required'),
})

const Register = () => {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      userName: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        await userSignup(values);
        console.log('User registered successfully');
        toast.success('Successfully Registered');
        navigate('/login');
      } catch (error) {
        console.error('Error registering user : ', error.message);
        toast.error('error register in')

      }
    },
  });



  return (
    <div className='registercontainer'>
      <div className='register-box '>
        <div className='registerform-section'>
          <form onSubmit={formik.handleSubmit}>
            <h2 className='registerheader'>Register Page</h2>

            <label>Uername :</label>
            <input type="text"
              name='userName'
              placeholder='enter the username'
              value={formik.values.userName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.userName && formik.errors.userName && (
              <div className="error-message">{formik.errors.userName}</div>
            )}

            <label>Email :</label>
            <input type='email'
              placeholder='enter the email'
              name='email'
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && <div className="error-message">{formik.errors.email}</div>}

            <label>Password :</label>
            <input placeholder='******** '
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.password && formik.errors.password &&
              <div className="error-message">{formik.errors.password}</div>}

            <label>ConfirmPassword :</label>
            <input type='password'
              name='confirmPassword'
              placeholder='********'
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.confirmPassword && formik.errors.confirmPassword && (
              <div className="error-message">{formik.errors.confirmPassword}</div>
            )}

            <button type='sumbit' className='register-btn'>submit</button>
            <p className="signup-link">
              Already have an account? <a href="/login" >Login</a>
            </p>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Register