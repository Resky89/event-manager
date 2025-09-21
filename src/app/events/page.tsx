import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import { events } from '@/data/events';
import { formatDate, formatDateRange } from '@/utils/formatDate';
import { getStatusColor, truncateText } from '@/utils/formatText';

export default function EventsPage() {
  const eventColumns = [
    { 
      header: 'Event', 
      accessor: 'title',
      render: (event: { id: string; title: string; description: string }) => (
        <div>
          <Link href={`/events/detail/${event.id}`} className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
            {event.title}
          </Link>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{truncateText(event.description, 60)}</p>
        </div>
      )
    },
    { 
      header: 'Date', 
      accessor: 'startDate', 
      render: (event: { startDate: string; endDate: string }) => formatDateRange(event.startDate, event.endDate)
    },
    { 
      header: 'Location', 
      accessor: 'location',
      render: (event: { location: string }) => truncateText(event.location, 30)
    },
    { 
      header: 'Status', 
      accessor: 'status', 
      render: (event: { status: string }) => (
        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(event.status)}`}>
          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
        </span>
      ) 
    },
    { 
      header: 'Actions', 
      accessor: 'id',
      render: (event: { id: string }) => (
        <div className="flex space-x-2">
          <Link href={`/events/detail/${event.id}`}>
            <Button variant="secondary" size="sm">View</Button>
          </Link>
          <Link href={`/events/edit/${event.id}`}>
            <Button variant="primary" size="sm">Edit</Button>
          </Link>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 px-2 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-xl sm:text-2xl font-bold">Events</h1>
        <Link href="/events/create">
          <Button className="w-full sm:w-auto">
            <i className="fas fa-plus mr-2"></i> Create Event
          </Button>
        </Link>
      </div>
      
      <Card>
        <div className="mb-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <h2 className="text-lg font-semibold">All Events</h2>
            <div className="flex flex-col sm:flex-row gap-2">
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white sm:max-w-xs">
                <option value="all">All Status</option>
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <input 
                type="text" 
                placeholder="Search events..." 
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white sm:max-w-xs" 
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table columns={eventColumns} data={events} />
        </div>
      </Card>
    </div>
  );
}