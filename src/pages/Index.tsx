import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-fashion.jpg";
import dress1 from "@/assets/products/dress-1.jpg";
import dress2 from "@/assets/products/dress-2.jpg";
import top1 from "@/assets/products/top-1.jpg";
import accessory1 from "@/assets/products/accessory-1.jpg";

const Index = () => {
  const featuredProducts = [
    { id: 1, image: dress1, name: "Floral Summer Dress", price: 25000, category: "Dresses" },
    { id: 2, image: dress2, name: "Elegant Evening Gown", price: 45000, category: "Dresses" },
    { id: 3, image: top1, name: "Silk Blush Blouse", price: 18000, category: "Tops" },
    { id: 4, image: accessory1, name: "Gold Statement Necklace", price: 12000, category: "Accessories" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <img
            src={heroImage}
            alt="Elegant fashion"
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-20">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-block text-sm font-sans uppercase tracking-[0.3em] text-primary mb-4">
              New Collection 2024
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-semibold text-foreground leading-tight mb-6">
              Discover Your
              <span className="block text-gradient-rose">Unique Style</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-sans font-light leading-relaxed mb-8 max-w-lg">
              Elegant, affordable, and trendy fashion for the modern woman. 
              Elevate your wardrobe with our curated collection.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button variant="hero" size="xl">
                  Shop Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="hero-outline" size="xl">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <span className="text-sm font-sans uppercase tracking-[0.3em] text-primary">
              Explore
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mt-2">
              Shop by Category
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[
              { name: "Dresses", image: dress1 },
              { name: "Tops", image: top1 },
              { name: "Shoes", image: dress2 },
              { name: "Accessories", image: accessory1 },
            ].map((category, index) => (
              <Link
                key={category.name}
                to="/shop"
                className="group relative aspect-[3/4] rounded-lg overflow-hidden shadow-card hover:shadow-hover transition-all duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-4 lg:p-6">
                  <h3 className="text-xl lg:text-2xl font-serif font-medium text-background">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 lg:mb-16">
            <div>
              <span className="text-sm font-sans uppercase tracking-[0.3em] text-primary">
                Curated Selection
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mt-2">
                Featured Products
              </h2>
            </div>
            <Link to="/shop" className="mt-4 md:mt-0">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                category={product.category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About/Brand Story Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-sans uppercase tracking-[0.3em] text-primary">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-foreground mt-2 mb-6">
              Fashion with Purpose
            </h2>
            <p className="text-lg text-muted-foreground font-sans font-light leading-relaxed mb-8">
              At Hafsat's Fashion, we believe every woman deserves to feel beautiful and confident. 
              Our carefully curated collection combines timeless elegance with contemporary trends, 
              offering affordable luxury that doesn't compromise on quality.
            </p>
            <Link to="/contact">
              <Button variant="default" size="lg">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-semibold text-primary-foreground mb-4">
              Stay in Style
            </h2>
            <p className="text-primary-foreground/80 font-sans mb-8">
              Subscribe to our newsletter for exclusive offers and new arrivals.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-6 rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button variant="gold" size="lg" type="submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
