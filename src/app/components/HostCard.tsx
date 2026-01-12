import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Host } from '../data/mockData';
import { Card } from './ui/card';

interface HostCardProps {
  host: Host;
}

export default function HostCard({ host }: HostCardProps) {
  return (
    <Link to={`/host/${host.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-square relative overflow-hidden">
          <img
            src={host.photo}
            alt={host.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          {host.verified && (
            <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-semibold">
              ✓ Verified
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-gray-900">{host.name}</h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-current text-[#FF385C]" />
              <span className="text-sm font-semibold">{host.rating}</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">{host.cuisine.join(' • ')}</p>
          <p className="text-sm text-gray-500">{host.distance} km away</p>
          <p className="text-sm text-gray-500 mt-1">{host.reviewCount} reviews</p>
        </div>
      </Card>
    </Link>
  );
}
