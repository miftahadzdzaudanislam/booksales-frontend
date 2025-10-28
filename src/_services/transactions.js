import { API } from "../_api";

// Function to READ (get) all transactions
export const getTransaction = async () => {
    const { data } = await API.get('/transactions', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
    })
    return data.data
}

// Function to CREATE (add) a new transactions
export const createTransaction = async (data) => {
    try {
        const response = await API.post('/transactions', data, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        });
        return response.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to READ (get) a transaction ID
export const showTransactions = async (id) => {
    try {
        const { data } = await API.get(`/transactions/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
        return data.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to DELETE a transaction by ID
export const deleteTransaction = async (id) => {
    try {
        await API.delete(`/transactions/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    } catch (error) {
        console.log(error);
        throw error
    }
}

// Function to READ (get) transactions for currently authenticated user
export const getMyTransactions = async () => {
    const { data } = await API.get('/my-transactions', {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`
        }
    })
    return data.data
}

// Function to DELETE a transaction for authenticated user 
export const deleteMyTransaction = async (id) => {
    try {
        await API.delete(`/my-transactions/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        })
    } catch (error) {
        console.log(error);
        throw error
    }
}