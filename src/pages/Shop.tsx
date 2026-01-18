import { useState } from "react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

// Product imports
import dress1 from "@/assets/products/dress-1.jpg";
import dress2 from "@/assets/products/dress-2.jpg";
import dress3 from "@/assets/products/dress-3.jpg";
import dress4 from "@/assets/products/dress-4.jpg";
import top1 from "@/assets/products/top-1.jpg";
import top2 from "@/assets/products/top-2.jpg";
import top3 from "@/assets/products/top-3.jpg";
import top4 from "@/assets/products/top-4.jpg";
import shoes1 from "@/assets/products/shoes-1.jpg";
import shoes2 from "@/assets/products/shoes-2.jpg";
import shoes3 from "@/assets/products/shoes-3.jpg";
import shoes4 from "@/assets/products/shoes-4.jpg";
import accessory1 from "@/assets/products/accessory-1.jpg";
import accessory2 from "@/assets/products/accessory-2.jpg";
import accessory3 from "@/assets/products/accessory-3.jpg";
import accessory4 from "@/assets/products/accessory-4.jpg";

const products = [
  { id: 1, image: dress1, name: "Floral Summer Dress", price: 25000, category: "Dresses" },
  { id: 2, image: dress2, name: "Elegant Evening Gown", price: 45000, category: "Dresses" },
  { id: 3, image: dress3, name: "Red Cocktail Dress", price: 38000, category: "Dresses" },
  { id: 4, image: dress4, name: "White Wrap Midi Dress", price: 32000, category: "Dresses" },
  { id: 5, image: top1, name: "Silk Blush Blouse", price: 18000, category: "Tops" },
  { id: 6, image: top2, name: "White Lace Top", price: 22000, category: "Tops" },
  { id: 7, image: top3, name: "Navy Satin Blouse", price: 20000, category: "Tops" },
  { id: 8, image: top4, name: "Cream Cashmere Sweater", price: 28000, category: "Tops" },
  { id: 9, image: shoes1, name: "Nude Stiletto Heels", price: 35000, category: "Shoes" },
  { id: 10, image: shoes2, name: "Black Strappy Sandals", price: 32000, category: "Shoes" },
  { id: 11, image: shoes3, name: "Gold Strappy Heels", price: 38000, category: "Shoes" },
  { id: 12, image: shoes4, name: "Black Patent Pumps", price: 42000, category: "Shoes" },
  { id: 13, image: accessory1, name: "Gold Statement Necklace", price: 12000, category: "Accessories" },
  { id: 14, image: accessory2, name: "Rose Gold Handbag", price: 28000, category: "Accessories" },
  { id: 15, image: accessory3, name: "Pearl Clutch Bag", price: 24000, category: "Accessories" },
  { id: 16, image: accessory4, name: "Diamond Drop Earrings", price: 15000, category: "Accessories" },
];

const categories = ["All", "Dresses", "Tops", "Shoes", "Accessories"];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-sans uppercase tracking-[0.3em] text-primary">
              Our Collection
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mt-2 mb-4">
              Shop All Products
            </h1>
            <p className="text-muted-foreground font-sans">
              Discover our curated selection of elegant, affordable, and trendy fashion pieces.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Products */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 lg:gap-4 mb-10 lg:mb-14">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="min-w-[100px]"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  category={product.category}
                />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No products found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12 lg:py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-primary-foreground mb-3">
            Free Delivery on Orders Over ₦50,000
          </h2>
          <p className="text-primary-foreground/80 font-sans">
            Shop now and enjoy free nationwide shipping on qualifying orders.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
