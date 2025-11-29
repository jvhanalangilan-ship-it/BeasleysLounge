import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Flame, Leaf } from "lucide-react";

import butterChicken from "@assets/generated_images/butter_chicken_indian_dish.png";
import seekhKebabs from "@assets/generated_images/lamb_seekh_kebabs_platter.png";
import samosas from "@assets/generated_images/crispy_samosas_with_chutneys.png";
import nachos from "@assets/generated_images/loaded_nachos_bar_food.png";
import fishChips from "@assets/generated_images/fish_and_chips_basket.png";
import cocktail from "@assets/generated_images/craft_whiskey_cocktail_glass.png";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  spicy?: boolean;
  vegetarian?: boolean;
  popular?: boolean;
}

interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

// todo: remove mock functionality
const menuData: MenuCategory[] = [
  {
    id: "indian",
    label: "Indian Specialties",
    items: [
      {
        id: "1",
        name: "Butter Chicken",
        description: "Tender chicken in rich, creamy tomato sauce with aromatic spices. Served with basmati rice.",
        price: "$18.99",
        image: butterChicken,
        popular: true,
      },
      {
        id: "2",
        name: "Lamb Seekh Kebabs",
        description: "Grilled spiced lamb kebabs with mint chutney, pickled onions, and warm naan.",
        price: "$22.99",
        image: seekhKebabs,
        spicy: true,
      },
      {
        id: "3",
        name: "Paneer Tikka Masala",
        description: "Cottage cheese cubes in spiced tomato gravy with bell peppers and onions.",
        price: "$16.99",
        vegetarian: true,
      },
      {
        id: "4",
        name: "Chicken Biryani",
        description: "Fragrant basmati rice layered with spiced chicken, saffron, and fried onions.",
        price: "$19.99",
        spicy: true,
        popular: true,
      },
    ],
  },
  {
    id: "appetizers",
    label: "Appetizers",
    items: [
      {
        id: "5",
        name: "Samosa Platter",
        description: "Crispy pastry pockets filled with spiced potatoes and peas. Served with tamarind and mint chutneys.",
        price: "$9.99",
        image: samosas,
        vegetarian: true,
        popular: true,
      },
      {
        id: "6",
        name: "Loaded Nachos",
        description: "Crispy tortilla chips topped with melted cheese, pulled chicken, jalapenos, sour cream, and guacamole.",
        price: "$14.99",
        image: nachos,
      },
      {
        id: "7",
        name: "Tandoori Wings",
        description: "Smoky grilled wings marinated in yogurt and Indian spices. Served with cooling raita.",
        price: "$13.99",
        spicy: true,
      },
      {
        id: "8",
        name: "Onion Bhaji",
        description: "Crispy onion fritters with chickpea flour and cumin. Served with mint chutney.",
        price: "$8.99",
        vegetarian: true,
      },
    ],
  },
  {
    id: "bar",
    label: "Bar Favorites",
    items: [
      {
        id: "9",
        name: "Fish & Chips",
        description: "Beer-battered Atlantic cod with thick-cut fries, mushy peas, and house tartar sauce.",
        price: "$17.99",
        image: fishChips,
        popular: true,
      },
      {
        id: "10",
        name: "Classic Burger",
        description: "Half-pound Angus beef patty with aged cheddar, lettuce, tomato, and special sauce.",
        price: "$16.99",
      },
      {
        id: "11",
        name: "Buffalo Cauliflower",
        description: "Crispy cauliflower florets tossed in buffalo sauce. Served with blue cheese dip.",
        price: "$12.99",
        vegetarian: true,
        spicy: true,
      },
      {
        id: "12",
        name: "Pulled Pork Sliders",
        description: "Slow-smoked pork with tangy coleslaw on brioche buns. Served with fries.",
        price: "$14.99",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        id: "13",
        name: "Masala Old Fashioned",
        description: "Bourbon infused with chai spices, bitters, and orange peel. Our signature cocktail.",
        price: "$14",
        image: cocktail,
        popular: true,
      },
      {
        id: "14",
        name: "Mango Lassi Martini",
        description: "Vodka shaken with fresh mango puree, yogurt, and cardamom.",
        price: "$13",
      },
      {
        id: "15",
        name: "Craft Beer Selection",
        description: "Rotating selection of local and imported craft beers.",
        price: "$8",
      },
      {
        id: "16",
        name: "Fresh Lime Soda",
        description: "Sparkling water with fresh lime juice, mint, and a hint of cumin.",
        price: "$5",
        vegetarian: true,
      },
    ],
  },
];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Card className="overflow-hidden hover-elevate group" data-testid={`card-menu-${item.id}`}>
      {item.image && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {item.name}
          </h3>
          <span className="font-semibold text-primary shrink-0">{item.price}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
          {item.description}
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          {item.popular && (
            <Badge variant="default" className="text-xs">Popular</Badge>
          )}
          {item.vegetarian && (
            <Badge variant="secondary" className="text-xs gap-1">
              <Leaf className="w-3 h-3" /> Vegetarian
            </Badge>
          )}
          {item.spicy && (
            <Badge variant="secondary" className="text-xs gap-1">
              <Flame className="w-3 h-3" /> Spicy
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("indian");

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">
            Our Menu
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            A Fusion of Flavors
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From authentic Indian specialties to beloved bar classics, our menu
            celebrates bold flavors and quality ingredients.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full flex flex-wrap justify-center gap-2 bg-transparent h-auto mb-8 p-1">
            {menuData.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="px-6 py-2.5 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid={`tab-${category.id}`}
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuData.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
