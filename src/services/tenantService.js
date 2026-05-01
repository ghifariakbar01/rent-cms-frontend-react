
// services/tenantService.js
const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const tenantService = {
    async createTenant(tenantData) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/tenants`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tenantData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(tenantData.error || 'Failed to create tenant');
        }

        return data;
    },

    async penalty(tenantData) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/payments/penalty`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(tenantData)
        });

        const data = await response.json();

        if (!response.ok) {
            if (data.message) {
                throw new Error(data.message || 'Failed to pay');
            } else {
                throw new Error(data.error || 'Failed to pay');
            }
        }

        return data;
    },


    async payment(request) {
        const token = localStorage.getItem('token');

        const response = await fetch(`${API_BASE_URL}/payments`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(request)
        });

        const data = await response.json();

        if (!response.ok) {
            if (data.message) {
                throw new Error(data.message || 'Failed to pay');
            }
            throw new Error(request.error || 'Failed to pay');
        }

        return data;
    },
};