// services/roomService.js
const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const roomService = {
    async createRoom(roomData) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/rooms`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(roomData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to create room');
        }

        return data;
    },

    async getRooms(propertyId) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/rooms`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
            },
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch rooms');
        }

        return data;
    },
};