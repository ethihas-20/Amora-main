import axios from 'axios';

const API_URL = '/api/images';

export const fetchImages = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching images: ' + error.message);
    }
};

export const uploadImage = async (formData) => {
    try {
        const response = await axios.post(API_URL, formData, {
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
        const response = await axios.delete(`${API_URL}/${imageId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error deleting image: ' + error.message);
    }
};