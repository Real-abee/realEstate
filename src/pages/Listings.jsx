import { useState } from "react";
import properties from "../data/properties.json";
import { PropertyCard } from "../components/ui/PropertyCard";
import { Filter } from "lucide-react";

export const Listings = () => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? properties : properties.filter(p => p.type.toLowerCase() === filter);
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      <div className="flex flex-wrap justify-between items-center mb-10 gap-4">
        <h1 className="text-4xl font-bold">All Land Listings</h1>
        <div className="flex items-center gap-2 bg-white rounded-full shadow px-4 py-2">
          <Filter className="w-4 h-4" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="bg-transparent outline-none">
            <option value="all">All Types</option>
            <option value="agricultural">Agricultural</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(prop => <PropertyCard key={prop.id} property={prop} />)}
      </div>
    </div>
  );
};