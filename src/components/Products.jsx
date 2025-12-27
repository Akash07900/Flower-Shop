// import ProductCard from "../components/ProductCard";
import ProductCard from "./ProductCard";
const flowers = [
  {
    id: 1,
    name: "Rose Bouquet",
    price: 500,
    image: "https://images.unsplash.com/photo-1526045478516-99145907023c"
  },
  {
    id: 2,
    name: "Tulip Bunch",
    price: 700,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
  },
  {
    id: 3,
    name: "Sunflower",
    price: 300,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
  },
  {
    id: 4,
    name: "Orchid Vase",
    price: 1200,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  },
  {
    id: 5,
    name: "Lily Basket",
    price: 650,
    image: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0"
  },
  {
    id: 6,
    name: "Mixed Flower Box",
    price: 900,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946"
  }
];

const Products = () => {
  return (
    <section className="products">
      <h2>Our Flowers 💐</h2>
      <div className="product-grid">
        {flowers.map((flower) => (
          <ProductCard key={flower.id} flower={flower} />
        ))}
      </div>
    </section>
  );
};

export default Products;
