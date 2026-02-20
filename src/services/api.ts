import axios from 'axios';
import type { Part } from '../types';

// In a real app, this URL comes from the backend team
const API_URL = 'https://api.factory-data.com/parts';

export const fetchParts = async (): Promise<Part[]> => {
    // Note: This is an example placeholder. In a real project, this would 
    // be a valid endpoint. For now, we use the local initial state.
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.warn("API not available, using mock data", error);
        throw error;
    }
};
