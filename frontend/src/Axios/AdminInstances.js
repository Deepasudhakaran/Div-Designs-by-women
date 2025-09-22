import axios from 'axios';
const AdminInstances = axios.create({
    baseURL:'http://localhost:8080/admin',
});
export {AdminInstances}