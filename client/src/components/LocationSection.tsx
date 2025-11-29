import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Phone, Mail } from "lucide-react";

// todo: remove mock functionality
const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "4:00 PM - 10:00 PM" },
  { day: "Wednesday", time: "4:00 PM - 10:00 PM" },
  { day: "Thursday", time: "4:00 PM - 11:00 PM" },
  { day: "Friday", time: "4:00 PM - 12:00 AM" },
  { day: "Saturday", time: "12:00 PM - 12:00 AM" },
  { day: "Sunday", time: "12:00 PM - 9:00 PM" },
];

export default function LocationSection() {
  const currentDay = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="location" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">
            Visit Us
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Find Your Way to Beasley's
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're located in the heart of downtown. Stop by for a meal or give us
            a call to make a reservation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6 sm:p-8">
            <h3 className="font-serif text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Hours of Operation
            </h3>
            <div className="space-y-3">
              {hours.map((item) => (
                <div
                  key={item.day}
                  className={`flex justify-between items-center py-2 border-b border-border last:border-0 ${
                    item.day === currentDay ? "text-primary font-medium" : ""
                  }`}
                  data-testid={`text-hours-${item.day.toLowerCase()}`}
                >
                  <span className="text-foreground">{item.day}</span>
                  <span className={item.time === "Closed" ? "text-muted-foreground" : ""}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Address</p>
                  <p className="text-muted-foreground">
                    4553 Greig Ave<br />
                    Terrace, BC, Canada
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href="tel:+1234567890"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-phone"
                  >
                    (123) 456-7890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href="mailto:hello@beasleyslounge.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-email"
                  >
                    hello@beasleyslounge.com
                  </a>
                </div>
              </div>
            </div>

            <Button className="w-full mt-8" size="lg" data-testid="button-reserve-location">
              Reserve a Table
            </Button>
          </Card>

          <div className="h-[400px] lg:h-auto min-h-[400px] rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2373.8647889574385!2d-128.60547492354!3d54.51627897266065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5472951f8c7f1c89%3A0x1234567890abcdef!2s4553%20Greig%20Ave%2C%20Terrace%2C%20BC%2C%20Canada!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Beasley's Lounge & Grill Location"
              className="grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
