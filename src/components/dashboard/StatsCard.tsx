import React from 'react';
import Card from '../ui/Card';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: string;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, color }) => {
  return (
    <Card className="flex items-center">
      <div className={`p-3 rounded-full ${color} mr-4`}>
        <i className={`fas fa-${icon} text-white text-xl`}></i>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </Card>
  );
};

export default StatsCard;