import { API } from "../_api"

// Function to READ (get) all books
export const getBooks = async () => {
    const {data} = await API.get('./books')
    return data.data
}

// Function to CREATE (add) a new book
export const createBook = async (data) => {
    try {
        const response = await API.post('./books', data)
        return response.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to READ (get) a single book by ID
export const showBook = async (id) => {
    try {
        const { data } = await API.get(`./books/${id}`)
        return data.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to UPDATE a book by ID
export const updateBook = async (id, data) => {
    try {
        const response = await API.post(`./books/${id}`, data)
        return response.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to DELETE a book by ID
export const deleteBook = async (id) => {
    try {
        await API.delete(`./books/${id}`)
    } catch (error) {
        console.log(error);
        throw error
    }
}