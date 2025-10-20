import ProductCard from "./ProductCard";
import productCreams from "@/assets/product-creams.jpg";
import productEdgeGel from "@/assets/product-edge-gel.jpg";
import productBodyEssence from "@/assets/product-body-essence.jpg";
import productGiftSet from "@/assets/product-gift-set.jpg";
import productMicellar from "@/assets/product-micellar.jpg";
import productMiracleCream from "@/assets/product-miracle-cream.jpg";

const products = [
  {
    id: 1,
    name: "Day and Night Creams",
    price: "US$22.00",
    image: productCreams,
    description: "Complete skincare duo for 24/7 protection"
  },
  {
    id: 2,
    name: "Edge Gel with Brush",
    price: "US$18.00",
    image: productEdgeGel,
    description: "Perfect control for flawless edges"
  },
  {
    id: 3,
    name: "Body Essence",
    price: "US$25.00",
    image: productBodyEssence,
    description: "Luxurious hydration for radiant skin"
  },
  {
    id: 4,
    name: "Rose Gold Watch & Lipstick Set",
    price: "US$45.00",
    image: productGiftSet,
    description: "Perfect gift for the beauty enthusiast"
  },
  {
    id: 5,
    name: "Micellar Water",
    price: "US$1.00",
    image: productMicellar,
    description: "With Night Cream purchase - Gentle cleansing"
  },
  {
    id: 6,
    name: "Miracle Cream",
    price: "US$28.00",
    image: productMiracleCream,
    description: "Premium skincare for visible results"
  },
];

const ProductGrid = () => {
  return (
    <section id="shop" className="py-16 md:py-24">
      <div className="container px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of premium beauty essentials
          </p>
        </div>

        <div className="mb-8 p-4 bg-gradient-accent rounded-lg text-center animate-scale-in">
          <p className="font-semibold text-foreground">
            🎁 Special Offer: Buy any Night Cream for $22 & Get Micellar Water for just $1!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
