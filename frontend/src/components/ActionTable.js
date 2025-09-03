import React from 'react';

const ActionTable = ({ actions, onEdit, onDelete, isLoading }) => {
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  if (isLoading) {
    return <div className="loading">Loading actions...</div>;
  }

  if (actions.length === 0) {
    return (
      <div className="no-actions">
        <p>No sustainability actions recorded yet.</p>
        <p>Add your first action using the form above!</p>
      </div>
    );
  }

  return (
    <div className="action-table-container">
      <h3>Sustainability Actions ({actions.length} total)</h3>
      
      <table className="action-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Action</th>
            <th>Date</th>
            <th>Points</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {actions.map((action) => (
            <tr key={action.id}>
              <td>{action.id}</td>
              <td className="action-description">{action.action}</td>
              <td>{formatDate(action.date)}</td>
              <td className="points">{action.points}</td>
              <td className="action-buttons">
                <button 
                  onClick={() => onEdit(action)}
                  className="edit-btn"
                  title="Edit this action"
                >
                  Edit
                </button>
                <button 
                  onClick={() => onDelete(action.id)}
                  className="delete-btn"
                  title="Delete this action"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="table-summary">
        Total Points: {actions.reduce((sum, action) => sum + action.points, 0)}
      </div>
    </div>
  );
};

export default ActionTable;