import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Tendai M.",
    location: "Harare",
    content: "Amazing products and such quick delivery! My skin has never looked better. The day and night cream set is my absolute favorite.",
    rating: 5
  },
  {
    name: "Chipo N.",
    location: "Bulawayo",
    content: "Finally, a reliable beauty shop that delivers to my area! The quality is excellent and prices are fair. Highly recommend!",
    rating: 5
  },
  {
    name: "Rudo K.",
    location: "Mutare",
    content: "The customer service is outstanding and the products are authentic. I love the convenience of shopping from home!",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers across Zimbabwe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">{testimonial.content}</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
