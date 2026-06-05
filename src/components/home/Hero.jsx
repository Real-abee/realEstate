import { useTheme } from "../../context/ThemeContext";
import { Button } from "../ui/Button";
import { Search, Map } from "lucide-react";

export const Hero = () => {
  const { theme } = useTheme();
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center text-center">
      <div className="absolute inset-0 z-0">
        <img src={theme.images.heroBg} alt="Landscape" className="w-full h-full object-cover brightness-50" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 font-heading">{theme.content.companyName}</h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8">{theme.content.tagline}</p>
        <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">{theme.content.heroSub}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" className="text-lg px-8 py-4"><Search className="w-5 h-5" /> Explore Land</Button>
          <Button variant="outline" className="text-lg px-8 py-4 bg-white/10 backdrop-blur border-white text-white"><Map className="w-5 h-5" /> View on Map</Button>
        </div>
      </div>
    </section>
  );
};