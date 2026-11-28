import axios from 'axios';

const API_BASE_URL = 'http://your-api-url.com/api'; // Replace with your actual API base URL

export const fetchImages = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/images`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching images: ' + error.message);
    }
};

export const uploadImage = async (formData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/images/upload`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error uploading image: ' + error.message);
    }
};

export const deleteImage = async (imageId) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/images/${imageId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error deleting image: ' + error.message);
    }
};