import { API } from "../_api"

// Function to READ (get) all books
export const getBooks = async () => {
    const {data} = await API.get('/books')
    return data.data
}

// Function to CREATE (add) a new book
export const createBook = async (data) => {
    try {
        const response = await API.post('/books', data, {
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

// Function to READ (get) a single book by ID
export const showBook = async (id) => {
    try {
        const { data } = await API.get(`/books/${id}`)
        return data.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to UPDATE a book by ID
export const updateBook = async (id, data) => {
    try {
        const response = await API.post(`/books/${id}`, data, {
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

// Function to DELETE a book by ID
export const deleteBook = async (id) => {
    try {
        await API.delete(`/books/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    } catch (error) {
        console.log(error);
        throw error
    }
}