import React, { useState, useEffect } from 'react';

const ActionForm = ({ onSubmit, editAction, onCancel }) => {
  const [formData, setFormData] = useState({
    action: '',
    date: '',
    points: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (editAction) {
      setFormData({
        action: editAction.action || '',
        date: editAction.date || '',
        points: editAction.points?.toString() || ''
      });
    } else {
      // Reset form for new action
      setFormData({
        action: '',
        date: '',
        points: ''
      });
    }
  }, [editAction]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors as user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    if (!formData.action.trim()) {
      newErrors.action = 'Action description is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      
      if (selectedDate > today) {
        newErrors.date = 'Date cannot be in the future';
      }
    }

    if (!formData.points) {
      newErrors.points = 'Points are required';
    } else {
      const points = parseInt(formData.points);
      if (isNaN(points) || points < 0) {
        newErrors.points = 'Points must be a non-negative number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const submitData = {
        action: formData.action.trim(),
        date: formData.date,
        points: parseInt(formData.points)
      };

      await onSubmit(submitData);
      
      // Clear form if it's a new action (not editing)
      if (!editAction) {
        setFormData({
          action: '',
          date: '',
          points: ''
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: 'Failed to save action. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="action-form">
      <h3>{editAction ? 'Edit Action' : 'Add New Action'}</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="action">Action Description:</label>
          <input
            type="text"
            id="action"
            name="action"
            value={formData.action}
            onChange={handleChange}
            placeholder="e.g., Recycling, Using public transport"
            maxLength={255}
            disabled={isSubmitting}
          />
          {errors.action && <span className="error">{errors.action}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.date && <span className="error">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="points">Points:</label>
          <input
            type="number"
            id="points"
            name="points"
            value={formData.points}
            onChange={handleChange}
            placeholder="e.g., 25"
            min="0"
            disabled={isSubmitting}
          />
          {errors.points && <span className="error">{errors.points}</span>}
        </div>

        {errors.submit && <div className="error submit-error">{errors.submit}</div>}

        <div className="form-buttons">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="submit-btn"
          >
            {isSubmitting ? 'Saving...' : (editAction ? 'Update Action' : 'Add Action')}
          </button>
          
          {editAction && (
            <button 
              type="button" 
              onClick={onCancel}
              disabled={isSubmitting}
              className="cancel-btn"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ActionForm;