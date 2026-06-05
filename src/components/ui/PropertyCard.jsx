import React from 'react';
import { MapPin, Ruler, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
      <div className="relative h-56 overflow-hidden">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{property.title}</h3>
          <span className="text-sm bg-[rgb(var(--color-primary))]/10 text-[rgb(var(--color-primary))] px-2 py-1 rounded-full">{property.type}</span>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm mb-2">
          <MapPin className="w-4 h-4 mr-1" /> {property.location}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm">
          <div className="flex items-center text-gray-700 dark:text-gray-300">
            <Ruler className="w-4 h-4 mr-1 text-[rgb(var(--color-secondary))]" />
            <span>{property.size}</span>
          </div>
          <div className="flex items-center font-bold text-gray-900 dark:text-white">
            <span className="mr-1 text-[rgb(var(--color-secondary))] text-base">₦</span>
            <span className="text-base">{property.price.toLocaleString()} {property.priceUnit}</span>
          </div>
        </div>
        <Link to={`/property/${property.id}`} className="mt-4 inline-flex items-center text-[rgb(var(--color-primary))] font-semibold text-sm group">
          View Details <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};