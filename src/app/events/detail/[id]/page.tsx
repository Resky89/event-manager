import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { events } from '@/data/events';
import { formatDate, formatDateRange, formatTime } from '@/utils/formatDate';
import { getStatusColor } from '@/utils/formatText';

export default function EventDetailPage({ params }: { params: { id: string } }) {
  // Find the event by ID
  const event = events.find(e => e.id === params.id);
  
  // If event not found, show 404
  if (!event) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{event.title}</h1>
        <div className="flex space-x-2">
          <Link href={`/events/edit/${event.id}`}>
            <Button variant="primary">
              <i className="fas fa-edit mr-2"></i> Edit
            </Button>
          </Link>
          <Link href="/events">
            <Button variant="secondary">
              <i className="fas fa-arrow-left mr-2"></i> Back
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <h2 className="text-lg font-semibold mb-4">Event Details</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Description</h3>
                <p className="mt-1">{event.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Date & Time</h3>
                  <p className="mt-1">{formatDateRange(event.startDate, event.endDate)}</p>
                  <p className="text-sm text-gray-500">
                    {formatTime(event.startDate)} - {formatTime(event.endDate)}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Location</h3>
                  <p className="mt-1">{event.location}</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Status</h3>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm ${getStatusColor(event.status)}`}>
                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                </span>
              </div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold mb-4">Participants</h2>
            <div className="space-y-4">
              <p className="text-gray-500">No participants have registered yet.</p>
              <Button variant="secondary" size="sm">
                <i className="fas fa-user-plus mr-2"></i> Add Participant
              </Button>
            </div>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Button variant="secondary" className="w-full">
                <i className="fas fa-share-alt mr-2"></i> Share Event
              </Button>
              <Button variant="secondary" className="w-full">
                <i className="fas fa-calendar-plus mr-2"></i> Add to Calendar
              </Button>
              <Button variant="danger" className="w-full">
                <i className="fas fa-trash mr-2"></i> Cancel Event
              </Button>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold mb-4">Event Stats</h2>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-500">Created on</span>
                <p>{event.createdAt ? formatDate(event.createdAt) : '-'}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Last updated</span>
                <p>{(event.updatedAt || event.createdAt) ? formatDate(event.updatedAt || event.createdAt || '') : '-'}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Organizer</span>
                <p>{event.organizer || 'Admin'}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}