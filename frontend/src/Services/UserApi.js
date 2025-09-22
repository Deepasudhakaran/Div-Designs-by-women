import { UserIntances } from "../Axios/UserInstance"

export const userSignup = async (values) => {
    try{
        const response = await UserIntances.post('/insertUser', {...values});
        console.log('response:', response.data);
        return response.data;
        
    } catch(error){
        console.error('Error:', error);
        console.log('Error m=message :', error.message);
        throw error;   
    }
};

export const userLogin = async (userData) => {
    try{
        const response = await UserIntances.post('/userlogin', userData);
        return response.data;
    } catch (error){
        console.log('eroor logging in :',error.message);
        throw error;
    }
};

export const getproductlist = async() =>{
    try{
        const response = await UserIntances.get('/getproduct');
        return response.data;
    } catch (error){
        throw error;
    }
};

export const getProductDetails = async(id) =>{
    try{
        const response = await UserIntances.get('/getproductDetals');
        return response.data;
    } catch (error){
        throw error;
    }
};
