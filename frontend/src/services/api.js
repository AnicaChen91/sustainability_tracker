// src/services/api.js
import axios from 'axios';

// Base API configuration
const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions for sustainability actions
export const actionService = {
  // GET all actions
  getAllActions: async () => {
    try {
      const response = await api.get('/actions/');
      return response.data;
    } catch (error) {
      console.error('Error fetching actions:', error);
      throw error;
    }
  },

  // POST new action
  createAction: async (actionData) => {
    try {
      const response = await api.post('/actions/', actionData);
      return response.data;
    } catch (error) {
      console.error('Error creating action:', error);
      throw error;
    }
  },

  // PUT/PATCH update action
  updateAction: async (id, actionData) => {
    try {
      const response = await api.put(`/actions/${id}/`, actionData);
      return response.data;
    } catch (error) {
      console.error('Error updating action:', error);
      throw error;
    }
  },

  // DELETE action
  deleteAction: async (id) => {
    try {
      await api.delete(`/actions/${id}/`);
      return true;
    } catch (error) {
      console.error('Error deleting action:', error);
      throw error;
    }
  },
};

export default api;