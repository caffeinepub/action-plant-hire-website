import { useState } from 'react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { X, ZoomIn } from 'lucide-react';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: '/assets/Action.png', title: 'Action Plant Hire Logo', category: 'Branding' },
    { src: '/assets/cat_272d31709101224_24eba40f7b.webp', title: 'CAT Skid Steer Loader', category: 'Equipment' },
    { src: '/assets/Brisbane.jpg', title: 'Brisbane Skyline', category: 'Location' },
    { src: '/assets/https___mediacache.homeimprovementpages.com.au_creative_galleries_1205001_1210000_1206609_original_images_915016.jpg', title: 'Excavator in Action', category: 'Equipment' },
    { src: '/assets/diggermate-mini-excavator-hire.webp', title: 'Mini Excavator Hire', category: 'Equipment' },
    { src: '/assets/Sand,Soil & Gravel Removal Sunnybank Hills.jpg', title: 'Sand, Soil & Gravel Removal', category: 'Services' },
    { src: '/assets/csm_skidloader_home_construction__105_of_300__95a70b600d.jpg', title: 'Skid Loader Construction', category: 'Equipment' },
    { src: '/assets/Container Hire Sunnybank Hills Action Plant Hire Pty Ltd.jpg', title: 'Container Hire Service', category: 'Services' },
    { src: '/assets/Screenshot_20251204_141723_Maps.jpg', title: 'Service Area Map', category: 'Location' },
    { src: '/assets/Excavation & Earthmoving Sunnybank Hills Action Plant Hire Pty Ltd.jpeg', title: 'Excavation & Earthmoving', category: 'Services' },
    { src: '/assets/Container Transport Sunnybankhills Action Plant Hire.jpg', title: 'Container Transport', category: 'Services' },
    { src: '/assets/Cat 272D2.jpeg', title: 'CAT 272D2', category: 'Equipment' },
    { src: '/assets/Cat 272D2 Skid Steer ( Bob Cat ).jpeg', title: 'CAT 272D2 Skid Steer (Bob Cat)', category: 'Equipment' },
    { src: '/assets/IMG_4570.jpeg', title: 'Equipment Close-up', category: 'Equipment' },
    { src: '/assets/Mustang 2044 Skid Steer.jpeg', title: 'Mustang 2044 Skid Steer', category: 'Equipment' },
    { src: '/assets/IMG_3883.jpeg', title: 'Container Loading', category: 'Services' },
    { src: '/assets/Hammar Side Loader.jpeg', title: 'Hammar Side Loader', category: 'Equipment' },
  ];

  const categories = ['All', ...Array.from(new Set(images.map(img => img.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cat-black via-gray-900 to-cat-black text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-black">
              Our <span className="text-cat-yellow">Gallery</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Explore our fleet of professional equipment and completed projects
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-cat-yellow text-cat-black shadow-glow scale-105'
                    : 'bg-card text-foreground hover:bg-cat-yellow/10 hover:text-cat-yellow border-2 border-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer animate-fade-in-up bg-card border-2 border-border hover:border-cat-yellow transition-all duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-cat-black via-cat-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                    <span className="inline-block bg-cat-yellow text-cat-black px-3 py-1 rounded-full text-xs font-bold">
                      {image.category}
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-cat-yellow text-cat-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-glow">
                  <ZoomIn className="h-5 w-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-7xl w-full p-0 bg-cat-black/95 border-2 border-cat-yellow">
          <DialogClose className="absolute top-4 right-4 z-50 bg-cat-yellow text-cat-black p-2 rounded-full hover:bg-cat-orange transition-colors shadow-glow">
            <X className="h-6 w-6" />
          </DialogClose>
          {selectedImage && (
            <div className="relative w-full h-[90vh] flex items-center justify-center p-4">
              <img
                src={selectedImage}
                alt="Full size"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
