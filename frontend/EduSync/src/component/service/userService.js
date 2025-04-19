
import axios from 'axios';
const API_BASE = 'http://localhost:9921/api/users';

export const getAllUsers = () => axios.get(API_BASE);
export const createUser = (user) => axios.post(API_BASE, user);
