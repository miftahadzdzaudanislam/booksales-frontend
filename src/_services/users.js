import { API } from "../_api"

// Function to READ (get) all users
export const getUsers = async () => {
    const {data} = await API.get('/users', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
    })
    return data.data
}

// Function to DELETE a user by ID
export const deleteUser = async (id) => {
    try {
        await API.delete(`/users/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to SHOW a profile
export const getUserProfile = async () => {
    const {data} = await API.get('/profile', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
    })
    return data.data
}