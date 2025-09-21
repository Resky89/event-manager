export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  organizer: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  attendees: number;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Tech Conference 2023',
    description: 'Annual technology conference featuring the latest innovations and industry trends.',
    location: 'Jakarta Convention Center',
    startDate: '2023-11-15T09:00:00',
    endDate: '2023-11-17T18:00:00',
    organizer: 'Tech Indonesia',
    status: 'completed',
    attendees: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    createdAt: '2023-10-01T10:00:00',
    updatedAt: '2023-10-15T14:30:00',
  },
  {
    id: '2',
    title: 'Web Development Workshop',
    description: 'Hands-on workshop on modern web development techniques and frameworks.',
    location: 'Digital Hub Bandung',
    startDate: '2023-12-05T10:00:00',
    endDate: '2023-12-05T16:00:00',
    organizer: 'Code Academy',
    status: 'completed',
    attendees: 50,
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    createdAt: '2023-11-20T09:15:00',
    updatedAt: '2023-11-25T11:45:00',
  },
  {
    id: '3',
    title: 'Digital Marketing Summit',
    description: 'Comprehensive summit on digital marketing strategies and tools.',
    location: 'Grand Hyatt Jakarta',
    startDate: '2024-01-20T08:30:00',
    endDate: '2024-01-21T17:00:00',
    organizer: 'Marketing Association',
    status: 'upcoming',
    attendees: 300,
    createdAt: '2023-12-15T13:20:00',
    imageUrl: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: '4',
    title: 'AI and Machine Learning Bootcamp',
    description: 'Intensive bootcamp on artificial intelligence and machine learning fundamentals.',
    location: 'Online',
    startDate: '2024-02-10T09:00:00',
    endDate: '2024-02-14T17:00:00',
    organizer: 'Data Science Indonesia',
    status: 'upcoming',
    attendees: 150,
    imageUrl: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: '5',
    title: 'Startup Pitch Competition',
    description: 'Competition for startups to pitch their ideas to investors and win funding.',
    location: 'Surabaya Business Hub',
    startDate: '2024-03-05T13:00:00',
    endDate: '2024-03-05T18:00:00',
    organizer: 'Venture Capital Group',
    status: 'upcoming',
    attendees: 80,
    imageUrl: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  }
];