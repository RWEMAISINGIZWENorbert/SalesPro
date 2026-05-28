import apiClient from "../api/apiClient";

const productService = {
     getAll: async () => {
         const response = await apiClient.get('/product');
         return response.data;
     },

    create: async (payload) => {
        const response = await apiClient.post('/product', {payload});
        return response.data;
    },
    update: async (id, payload) => {
        const response = await apiClient.put(`/product/${id}`, {payload});
        return response.data
    },
    delete: async (id) => {
        const response = await apiClient.delete(`/product/${id}`);
        return response.data
    } 
}

export default productService;