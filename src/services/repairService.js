// services/repairService.js
const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const repairService = {
    async createRepair(body) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/repair_request`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to create repair');
        }

        return data;
    },

    async getRepairs(roomId) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/repair_request?room_id=${roomId}`, {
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

    async getRepairMaster() {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/repairs`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
            },
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to repair master');
        }

        return data;
    },
};