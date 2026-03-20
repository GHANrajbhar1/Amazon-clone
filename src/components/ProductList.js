import ProductCard from './ProductCard';

const products = [
    {
        id: 1,
        title: "Apple iPhone 15",
        price: 79999,
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=300",
        rating: 4.5
    },
    {
        id: 2,
        title: "Samsung Galaxy S24",
        price: 69999,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300",
        rating: 4.3
    },
    {
        id: 3,
        title: "Sony Headphones",
        price: 9999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
        rating: 4.7
    },
    {
        id: 4,
        title: "Nike Running Shoes",
        price: 4999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
        rating: 4.2
    },
    {
        id: 5,
        title: "Laptop Stand",
        price: 1999,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300",
        rating: 4.0
    },
    {
        id: 6,
        title: "Mechanical Keyboard",
        price: 3999,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
        rating: 4.6
    },
];

function ProductList() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        id={product.id}
                        title={product.title}
                        price={product.price}
                        image={product.image}
                        rating={product.rating}
                    />
                ))}
            </div>
        </div>
    );
}

export default ProductList;