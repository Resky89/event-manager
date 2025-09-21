import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Calendar from '@/components/calendar/Calendar';
import { events } from '@/data/events';

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Calendar</h1>
        <div className="flex space-x-2">
          <Link href="/events/create">
            <Button>
              <i className="fas fa-plus mr-2"></i> Create Event
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <Card className="p-0">
          <Calendar events={events} />
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
            <div className="space-y-3">
              {events
                .filter(event => new Date(event.startDate) > new Date())
                .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
                .slice(0, 3)
                .map(event => (
                  <div key={event.id} className="p-3 border rounded-lg hover:bg-gray-50">
                    <Link href={`/events/detail/${event.id}`} className="block">
                      <h3 className="font-medium text-primary-600">{event.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(event.startDate).toLocaleDateString('id-ID', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </p>
                    </Link>
                  </div>
                ))}
              
              {events.filter(event => new Date(event.startDate) > new Date()).length === 0 && (
                <p className="text-gray-500">No upcoming events.</p>
              )}
              
              <Link href="/events" className="text-sm text-primary-600 hover:text-primary-700 inline-block mt-2">
                View all events <i className="fas fa-arrow-right ml-1"></i>
              </Link>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold mb-4">Calendar Tips</h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                  <i className="fas fa-lightbulb"></i>
                </div>
                <div>
                  <h3 className="font-medium">Navigate Between Months</h3>
                  <p className="text-sm text-gray-500">Use the arrows at the top of the calendar to move between months.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                  <i className="fas fa-calendar-plus"></i>
                </div>
                <div>
                  <h3 className="font-medium">Create New Events</h3>
                  <p className="text-sm text-gray-500">Click the "Create Event" button to add a new event to your calendar.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
                  <i className="fas fa-eye"></i>
                </div>
                <div>
                  <h3 className="font-medium">View Event Details</h3>
                  <p className="text-sm text-gray-500">Click on any event in the calendar to view its details.</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}