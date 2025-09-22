import axios from 'axios';

const UserIntances = axios.create({
    baseURL:'http://localhost:8080/users',

});
export { UserIntances}