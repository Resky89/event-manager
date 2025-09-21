export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'organizer' | 'attendee';
  joinDate: string;
  eventsOrganized?: number;
  eventsAttended?: number;
  avatarUrl?: string;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@eventmanager.com',
    role: 'admin',
    joinDate: '2023-01-15',
    eventsOrganized: 12,
    eventsAttended: 5,
    avatarUrl: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'organizer',
    joinDate: '2023-03-22',
    eventsOrganized: 8,
    eventsAttended: 3,
    avatarUrl: 'https://ui-avatars.com/api/?name=John+Doe&background=27AE60&color=fff',
  },
  {
    id: '3',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'organizer',
    joinDate: '2023-04-10',
    eventsOrganized: 5,
    eventsAttended: 7,
    avatarUrl: 'https://ui-avatars.com/api/?name=Jane+Smith&background=8E44AD&color=fff',
  },
  {
    id: '4',
    name: 'Robert Johnson',
    email: 'robert.johnson@example.com',
    role: 'attendee',
    joinDate: '2023-05-18',
    eventsOrganized: 0,
    eventsAttended: 12,
    avatarUrl: 'https://ui-avatars.com/api/?name=Robert+Johnson&background=D35400&color=fff',
  },
  {
    id: '5',
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    role: 'attendee',
    joinDate: '2023-06-05',
    eventsOrganized: 0,
    eventsAttended: 9,
    avatarUrl: 'https://ui-avatars.com/api/?name=Emily+Davis&background=C0392B&color=fff',
  }
];