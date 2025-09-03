import React, { useState, useEffect } from 'react';
import './App.css';
import { actionService } from './services/api';
import ActionForm from './components/ActionForm';
import ActionTable from './components/ActionTable';

function App() {
  const [actions, setActions] = useState([]);
  const [editingAction, setEditingAction] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Load actions on component mount
  useEffect(() => {
    loadActions();
  }, []);

  // Fetch all actions from API
  const loadActions = async () => {
    try {
      setIsLoading(true);
      setError('');
      const data = await actionService.getAllActions();
      setActions(data);
    } catch (error) {
      setError('Failed to load actions. Please check if the backend server is running.');
      console.error('Error loading actions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle creating new action
  const handleCreateAction = async (actionData) => {
    try {
      setError('');
      const newAction = await actionService.createAction(actionData);
      setActions(prev => [newAction, ...prev]);
    } catch (error) {
      throw error; // Re-throw to be handled by form
    }
  };

  // Handle updating existing action
  const handleUpdateAction = async (actionData) => {
    try {
      setError('');
      const updatedAction = await actionService.updateAction(editingAction.id, actionData);
      setActions(prev => 
        prev.map(action => 
          action.id === editingAction.id ? updatedAction : action
        )
      );
      setEditingAction(null); // Clear editing state
    } catch (error) {
      throw error; // Re-throw to be handled by form
    }
  };

  // Handle deleting action
  const handleDeleteAction = async (actionId) => {
    if (window.confirm('Are you sure you want to delete this action?')) {
      try {
        setError('');
        await actionService.deleteAction(actionId);
        setActions(prev => prev.filter(action => action.id !== actionId));
        
        // Clear editing state if we're deleting the action being edited
        if (editingAction && editingAction.id === actionId) {
          setEditingAction(null);
        }
      } catch (error) {
        setError('Failed to delete action. Please try again.');
        console.error('Error deleting action:', error);
      }
    }
  };

  // Handle starting to edit an action
  const handleEditAction = (action) => {
    setEditingAction(action);
    setError('');
  };

  // Handle canceling edit
  const handleCancelEdit = () => {
    setEditingAction(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌱 Sustainability Actions Tracker</h1>
        <p>Track your daily sustainability actions and earn points!</p>
      </header>

      <main className="App-main">
        {/* Error Display */}
        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}

        {/* Action Form */}
        <ActionForm
          onSubmit={editingAction ? handleUpdateAction : handleCreateAction}
          editAction={editingAction}
          onCancel={handleCancelEdit}
        />

        {/* Actions Table */}
        <ActionTable
          actions={actions}
          onEdit={handleEditAction}
          onDelete={handleDeleteAction}
          isLoading={isLoading}
        />
      </main>

      <footer className="App-footer">
        <p>CarbonSustain Internship Assignment - Fall 2025</p>
      </footer>
    </div>
  );
}

export default App;