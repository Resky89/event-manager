"use client";

import React from 'react';
import StatsCard from '@/components/dashboard/StatsCard';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import { events } from '@/data/events';
import { users } from '@/data/users';
import { formatDate } from '@/utils/formatDate';
import { getStatusColor } from '@/utils/formatText';
import Link from 'next/link';
import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function Dashboard() {
  // Calculate statistics
  const totalEvents = events.length;
  const upcomingEvents = events.filter(event => event.status === 'upcoming').length;
  const totalUsers = users.length;
  const totalAttendees = events.reduce((sum, event) => sum + event.attendees, 0);

  // Get recent events
  const recentEvents = [...events]
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
    .slice(0, 5);

  const eventColumns = [
    { header: 'Event', accessor: 'title' },
    { header: 'Date', accessor: 'startDate', render: (event: { startDate: string }) => formatDate(event.startDate) },
    { 
      header: 'Status', 
      accessor: 'status', 
      render: (event: { status: string }) => (
        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(event.status)}`}>
          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
        </span>
      ) 
    },
    { header: 'Attendees', accessor: 'attendees' },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 px-2 sm:px-0">
      <h1 className="text-xl sm:text-2xl font-bold">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatsCard 
          title="Total Events" 
          value={totalEvents} 
          icon="calendar" 
          color="bg-blue-500" 
        />
        <StatsCard 
          title="Upcoming Events" 
          value={upcomingEvents} 
          icon="calendar-plus" 
          color="bg-green-500" 
        />
        <StatsCard 
          title="Total Users" 
          value={totalUsers} 
          icon="users" 
          color="bg-purple-500" 
        />
        <StatsCard 
          title="Total Attendees" 
          value={totalAttendees} 
          icon="user-check" 
          color="bg-orange-500" 
        />
      </div>
      
      {/* Recent Events */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
          <h2 className="text-lg font-semibold mb-2 sm:mb-0">Recent Events</h2>
          <Link href="/events" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <Table columns={eventColumns} data={recentEvents} />
        </div>
      </Card>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="flex flex-col items-center justify-center p-4 sm:p-6 text-center">
          <div className="p-3 rounded-full bg-blue-100 mb-3 sm:mb-4">
            <i className="fas fa-calendar-plus text-blue-500 text-xl"></i>
          </div>
          <h3 className="font-medium mb-2">Create Event</h3>
          <p className="text-sm text-gray-500 mb-3 sm:mb-4">Add a new event to your calendar</p>
          <Link href="/events/create" className="btn btn-primary text-sm w-full sm:w-auto">
            Create Event
          </Link>
        </Card>
        
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <div className="p-3 rounded-full bg-purple-100 mb-4">
            <i className="fas fa-user-plus text-purple-500 text-xl"></i>
          </div>
          <h3 className="font-medium mb-2">Add User</h3>
          <p className="text-sm text-gray-500 mb-4">Register a new user to the system</p>
          <Link href="/users/create" className="btn btn-primary text-sm">
            Add User
          </Link>
        </Card>
        
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <div className="p-3 rounded-full bg-green-100 mb-4">
            <i className="fas fa-calendar-alt text-green-500 text-xl"></i>
          </div>
          <h3 className="font-medium mb-2">View Calendar</h3>
          <p className="text-sm text-gray-500 mb-4">See all events in calendar view</p>
          <Link href="/calendar" className="btn btn-primary text-sm">
            Open Calendar
          </Link>
        </Card>
      </div>
    </div>
  );
}