import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import { users } from '@/data/users';

export default function UsersPage() {
  const userColumns = [
    { 
      header: 'Name', 
      accessor: 'name',
      render: (user: { id: string; name: string }) => (
        <div>
          <Link href={`/users/detail/${user.id}`} className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
            {user.name}
          </Link>
        </div>
      )
    },
    { 
      header: 'Email', 
      accessor: 'email'
    },
    { 
      header: 'Role', 
      accessor: 'role',
      render: (user: { role: string }) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          user.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : 
          user.role === 'manager' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 
          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }`}>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </span>
      )
    },
    { 
      header: 'Actions', 
      accessor: 'id',
      render: (user: { id: string }) => (
        <div className="flex space-x-2">
          <Link href={`/users/detail/${user.id}`}>
            <Button variant="secondary" size="sm">View</Button>
          </Link>
          <Link href={`/users/edit/${user.id}`}>
            <Button variant="primary" size="sm">Edit</Button>
          </Link>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Users</h1>
        <Link href="/users/create">
          <Button>
            <i className="fas fa-plus mr-2"></i> Add User
          </Button>
        </Link>
      </div>
      
      <Card>
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">All Users</h2>
            <div className="flex space-x-2">
              <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white max-w-xs">
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="user">User</option>
              </select>
              <input 
                type="text" 
                placeholder="Search users..." 
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white max-w-xs" 
              />
            </div>
          </div>
        </div>
        <Table columns={userColumns} data={users} />
      </Card>
    </div>
  );
}