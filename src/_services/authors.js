import { API } from "../_api"

// Function to READ (get) all authors
export const getAuthors = async () => {
    const {data} = await API.get('/authors')
    return data.data
}

// Function to CREATE (add) a new author
export const createAuthors = async (data) => {
    try {
        const response = await API.post('/authors', data, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to READ (get) a single author by ID
export const showAuthor = async (id) => {
    try {
        const { data } = await API.get(`/authors/${id}`)
        return data.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to UPDATE a author by ID
export const updateAuthor = async (id, data) => {
    try {
        const response = await API.post(`/authors/${id}`, data, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to DELETE a author by ID
export const deleteAuthor = async (id) => {
    try {
        await API.delete(`./authors/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    } catch (error) {
        console.log(error);
        throw error
    }
}