import { AdminInstances } from "../Axios/AdminInstances";

export const addProduct = async (values) => {
    try{
        const response = await AdminInstances.post('/addproduct', {...values});
        console.log('response:', response.data);
        return response.data;
        
    } catch(error){
        console.error('Error:', error);
        console.log('Error m=message :', error.message);
        throw error;   
    }
};

export const getuserlist = async () =>{
    try{
        const response = await AdminInstances.get('/users');
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getproducs = async() =>{
    try{
        const response = await AdminInstances.get('/getproducts');
        return response.data;
    } catch (error){
        throw error;
    }
};

export const getDashBoard = async() =>{
    try{
        const response = await AdminInstances.get('/stats');
        return response.data;
    } catch (error){
        throw error;
    }
};

export const ProductDetails = async (id) => {
  try {
    const response = await AdminInstances.get(`/productsdetails/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
