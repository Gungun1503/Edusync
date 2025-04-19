
import React, { useEffect, useState } from 'react';
import {getAllUsers} from '../service/userService'

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getAllUsers().then(res => setUsers(res.data));
    }, []);

    return (
        <div>
            <h2>All Users</h2>
            <ul>
                {users.map(user => <li key={user.id}>{user.name} - {user.role}</li>)}
            </ul>
        </div>
    );
}

export default UserList;
