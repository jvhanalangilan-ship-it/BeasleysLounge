import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

import heroImage from "@assets/generated_images/cozy_restaurant_lounge_interior.png";
import butterChicken from "@assets/generated_images/butter_chicken_indian_dish.png";
import seekhKebabs from "@assets/generated_images/lamb_seekh_kebabs_platter.png";
import samosas from "@assets/generated_images/crispy_samosas_with_chutneys.png";
import nachos from "@assets/generated_images/loaded_nachos_bar_food.png";
import fishChips from "@assets/generated_images/fish_and_chips_basket.png";
import cocktail from "@assets/generated_images/craft_whiskey_cocktail_glass.png";
import barImage from "@assets/generated_images/restaurant_bar_interior_view.png";

// todo: remove mock functionality
const galleryImages = [
  { src: heroImage, alt: "Cozy lounge interior", category: "atmosphere" },
  { src: butterChicken, alt: "Butter Chicken dish", category: "food" },
  { src: barImage, alt: "Bar area", category: "atmosphere" },
  { src: seekhKebabs, alt: "Lamb Seekh Kebabs", category: "food" },
  { src: samosas, alt: "Samosa platter", category: "food" },
  { src: cocktail, alt: "Craft cocktail", category: "drinks" },
  { src: nachos, alt: "Loaded nachos", category: "food" },
  { src: fishChips, alt: "Fish and chips", category: "food" },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">
            Gallery
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            A Taste of Beasley's
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a visual journey through our dishes, drinks, and the warm
            atmosphere that makes Beasley's special.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className={`relative overflow-hidden rounded-lg group hover-elevate ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
              data-testid={`button-gallery-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-0">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
            data-testid="button-close-lightbox"
          >
            <X className="w-5 h-5" />
          </button>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery image"
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
