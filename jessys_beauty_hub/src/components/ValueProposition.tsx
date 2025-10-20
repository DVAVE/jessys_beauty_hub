import { Truck, Shield, DollarSign, Package, MapPin } from "lucide-react";

const values = [
  {
    icon: Package,
    title: "Easy & Reliable Ordering",
    description: "Simple checkout process with secure payment options"
  },
  {
    icon: Truck,
    title: "Fast Local Delivery",
    description: "Quick delivery across Zimbabwe to your doorstep"
  },
  {
    icon: DollarSign,
    title: "Affordable Prices",
    description: "Premium quality at prices that work for you"
  },
  {
    icon: Shield,
    title: "Quality Assured Products",
    description: "100% authentic products from trusted brands"
  },
  {
    icon: MapPin,
    title: "Door-to-Door Convenience",
    description: "We bring beauty products right to your home"
  }
];

const ValueProposition = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to making premium beauty accessible to everyone in Zimbabwe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-background shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 p-3 rounded-full bg-gradient-hero">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
