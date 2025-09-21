import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { users } from '@/data/users';

export default function UserDetailPage({ params }: { params: { id: string } }) {
  // Find the user by ID
  const user = users.find(u => u.id === params.id);
  
  // If user not found, show 404
  if (!user) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">User Profile</h1>
        <div className="flex space-x-2">
          <Link href={`/users/edit/${user.id}`}>
            <Button variant="primary">
              <i className="fas fa-edit mr-2"></i> Edit
            </Button>
          </Link>
          <Link href="/users">
            <Button variant="secondary">
              <i className="fas fa-arrow-left mr-2"></i> Back
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <h2 className="text-lg font-semibold mb-4">User Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Name</h3>
                  <p className="mt-1">{user.name}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Email</h3>
                  <p className="mt-1">{user.email}</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Role</h3>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm ${
                  user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 
                  user.role === 'organizer' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              </div>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold mb-4">Assigned Events</h2>
            <div className="space-y-4">
              <p className="text-gray-500">No events assigned to this user yet.</p>
              <Button variant="secondary" size="sm">
                <i className="fas fa-calendar-plus mr-2"></i> Assign Event
              </Button>
            </div>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Button variant="secondary" className="w-full">
                <i className="fas fa-envelope mr-2"></i> Send Email
              </Button>
              <Button variant="secondary" className="w-full">
                <i className="fas fa-key mr-2"></i> Reset Password
              </Button>
              <Button variant="danger" className="w-full">
                <i className="fas fa-user-slash mr-2"></i> Deactivate Account
              </Button>
            </div>
          </Card>
          
          <Card>
            <h2 className="text-lg font-semibold mb-4">Account Stats</h2>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-500">Member since</span>
                <p>January 15, 2023</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Last login</span>
                <p>Today, 10:45 AM</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Events created</span>
                <p>0</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}