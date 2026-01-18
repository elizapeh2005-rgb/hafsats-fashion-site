import { Button } from "./ui/button";

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  currency?: "₦" | "$";
  category?: string;
}

const ProductCard = ({
  image,
  name,
  price,
  currency = "₦",
  category,
}: ProductCardProps) => {
  const formattedPrice = price.toLocaleString();

  return (
    <div className="group relative bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500">
      {/* Image Container */}
      <div className="aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Quick Actions Overlay */}
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
        <Button variant="hero" size="sm" className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          Add to Cart
        </Button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {category && (
          <span className="text-xs font-sans uppercase tracking-wider text-muted-foreground">
            {category}
          </span>
        )}
        <h3 className="font-serif text-lg font-medium text-foreground mt-1 line-clamp-1">
          {name}
        </h3>
        <p className="font-sans text-primary font-semibold mt-2">
          {currency}{formattedPrice}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
