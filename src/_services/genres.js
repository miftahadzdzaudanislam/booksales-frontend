import { API } from "../_api"

// Function to READ (get) all genres
export const getGenres = async () => {
    const {data} = await API.get('/genres')
    return data.data
}

// Function to CREATE (add) a new genre
export const createGenres = async (data) => {
    try {
        const response = await API.post('/genres', data, {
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

// Function to READ (get) a single genre by ID
export const showGenre = async (id) => {
    try {
        const { data } = await API.get(`/genres/${id}`)
        return data.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to UPDATE a genre by ID
export const updateGenre = async (id, data) => {
    try {
        const response = await API.post(`/genres/${id}`, data, {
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

// Function to DELETE a genre by ID
export const deleteGenre = async (id) => {
    try {
        await API.delete(`/genres/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    } catch (error) {
        console.log(error);
        throw error
    }
}