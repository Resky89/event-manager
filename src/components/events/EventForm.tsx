import React from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Event } from '@/data/events';

interface EventFormProps {
  initialData?: Event;
  onSubmit: (data: Partial<Event>) => void;
  isEditing?: boolean;
}

const EventForm: React.FC<EventFormProps> = ({ initialData, onSubmit, isEditing = false }) => {
  const isEditMode = isEditing || !!initialData;

  // In a real app, this would use React's useState and form handling
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This would normally collect form data and pass to onSubmit
    onSubmit({
      // Form data would be collected here
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="title"
        label="Event Title"
        placeholder="Enter event title"
        value={initialData?.title || ''}
        required
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="startDate"
          label="Start Date & Time"
          type="datetime-local"
          value={initialData?.startDate ? new Date(initialData.startDate).toISOString().slice(0, 16) : ''}
          required
        />
        
        <Input
          id="endDate"
          label="End Date & Time"
          type="datetime-local"
          value={initialData?.endDate ? new Date(initialData.endDate).toISOString().slice(0, 16) : ''}
          required
        />
      </div>
      
      <Input
        id="location"
        label="Location"
        placeholder="Enter event location"
        value={initialData?.location || ''}
        required
      />
      
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-white mb-1">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          rows={4}
          className="input dark:bg-gray-700 dark:text-white dark:border-gray-600"
          placeholder="Enter event description"
          defaultValue={initialData?.description || ''}
          required
        ></textarea>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="organizer"
          label="Organizer"
          placeholder="Enter organizer name"
          value={initialData?.organizer || ''}
          required
        />
        
        <div className="mb-4">
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-white mb-1">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            id="status"
            className="input dark:bg-gray-700 dark:text-white dark:border-gray-600"
            defaultValue={initialData?.status || 'upcoming'}
            required
          >
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>
      
      <Input
        id="imageUrl"
        label="Image URL"
        placeholder="Enter image URL"
        value={initialData?.imageUrl || ''}
      />
      
      <div className="flex justify-end space-x-3 mt-6">
        <Button variant="secondary" type="button">
          Cancel
        </Button>
        <Button type="submit">
          {isEditMode ? 'Update Event' : 'Create Event'}
        </Button>
      </div>
    </form>
  );
};

export default EventForm;