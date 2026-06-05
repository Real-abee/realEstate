import React from 'react';
import { useParams, Link } from "react-router-dom";
import properties from "../data/properties.json";
import { ArrowLeft, Phone, Mail, MapPin, Ruler, Zap, Car } from "lucide-react";
import { Button } from "../components/ui/Button";

export const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);
  if (!property) return <div className="pt-32 text-center">Property not found</div>;

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      <Link to="/listings" className="inline-flex items-center text-[rgb(var(--color-primary))] mb-6"><ArrowLeft className="w-4 h-4 mr-1" /> Back to listings</Link>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <img src={property.image} alt={property.title} className="w-full h-96 object-cover rounded-2xl shadow-lg" />
          <h1 className="text-3xl md:text-4xl font-bold mt-6">{property.title}</h1>
          <div className="flex items-center text-gray-600 mt-2"><MapPin className="w-5 h-5 mr-1" /> {property.location}</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <div><Ruler className="w-5 h-5 text-[rgb(var(--color-primary))]" /><p className="text-sm">Size</p><p className="font-semibold">{property.size}</p></div>
            <div><span className="text-[rgb(var(--color-primary))] text-xl">₦</span><p className="text-sm">Price</p><p className="font-semibold">{property.price.toLocaleString()} {property.priceUnit}</p></div>
            <div><Zap className="w-5 h-5 text-[rgb(var(--color-primary))]" /><p className="text-sm">Utilities</p><p className="font-semibold">{property.utilities}</p></div>
            <div><Car className="w-5 h-5 text-[rgb(var(--color-primary))]" /><p className="text-sm">Road Access</p><p className="font-semibold">{property.roadAccess}</p></div>
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">Description</h2>
            <p className="text-gray-700 dark:text-gray-300">{property.description}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 h-fit sticky top-28">
          <h3 className="text-xl font-bold mb-4">Contact Agent</h3>
          <img src={property.agent.photo} alt={property.agent.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover" />
          <p className="text-center font-semibold">{property.agent.name}</p>
          <div className="mt-4 space-y-3">
            <Button variant="outline" className="w-full justify-center"><Phone className="w-4 h-4" /> Call {property.agent.phone}</Button>
            <Button variant="primary" className="w-full justify-center"><Mail className="w-4 h-4" /> Email Agent</Button>
          </div>
        </div>
      </div>
    </div>
  );
};