import barImage from "@assets/generated_images/restaurant_bar_interior_view.png";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Where Cultures &amp; Flavors Collide
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Beasley's Lounge &amp; Grill was born from a simple idea: what if we
                brought the rich, aromatic spices of India together with the
                comfort of classic American bar food?
              </p>
              <p>
                Founded in 2018 by the Beasley family, our restaurant has become
                a beloved neighborhood gathering spot. Whether you're craving our
                signature Butter Chicken, sharing a plate of loaded nachos with
                friends, or enjoying a Masala Old Fashioned at our bar, you'll
                find something to love.
              </p>
              <p>
                Our kitchen blends traditional recipes passed down through
                generations with creative twists that make each dish uniquely
                Beasley's. We source local ingredients whenever possible and
                take pride in creating a warm, welcoming space for all.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-primary">7+</p>
                <p className="text-sm text-muted-foreground">Years Serving</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Menu Items</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-primary">4.8</p>
                <p className="text-sm text-muted-foreground">Star Rating</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src={barImage}
                alt="Beasley's bar area with warm lighting"
                className="w-full rounded-lg object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg hidden sm:block">
                <p className="font-serif text-2xl font-bold">Est. 2018</p>
                <p className="text-sm opacity-90">Family Owned</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
