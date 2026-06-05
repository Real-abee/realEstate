import { PropertyCard } from "../ui/PropertyCard";
import properties from "../../data/properties.json";

export const FeaturedListings = () => {
  const featured = properties.slice(0, 3);
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">Prime Land <span className="text-[rgb(var(--color-primary))]">Opportunities</span></h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Carefully selected agricultural, residential, and commercial plots with clear titles.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map(prop => <PropertyCard key={prop.id} property={prop} />)}
      </div>
    </section>
  );
};