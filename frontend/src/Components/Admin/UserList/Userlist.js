import React, { useEffect, useState } from 'react'
import './Userlist.css'
import { getuserlist } from '../../../Services/AdminApi';

const Userlist = () => {
    const [userList, setuserList] = useState([]);

    const fetchUserList = async () => {
        try {
            const response = await getuserlist();
            if (response && response.users) {
                const users = response.users || [];
                setuserList(users); 
            } else {
                console.error('user list not avilable :', response);

            }
        } catch (error) {
            console.error('Error fetching user list:', error.message);
        }
    }

    useEffect(() => {
        fetchUserList();
    }, []);
    return (
        <div>
            <h1>Customers List</h1>
            <div className="userlist-container">
            <table className="userlist-table">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {userList.length> 0 ? (
                        userList.map((user, index) =>(
                            <tr key={user._id || index}>
                        <td>{index + 1}</td>
                        <td>{user.email}</td>
                        <td>{user.userName}</td>
                        <td>
                            <button className="btn block">Block</button>
                            <button className="btn unblock">Unblock</button>
                        </td>
                    </tr>
                        ))
                    ):(
                        <tr>
                            <td colSpan='4'>No users found</td>
                        </tr>
                    )}
                    
                </tbody>
            </table>
        </div>
        </div>
        
    )
}

export default Userlist