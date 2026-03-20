import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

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

function ProductDetail() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) return <p className="p-8">Product not found!</p>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded shadow p-6 flex gap-8">

                {/* Image */}
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-64 h-64 object-contain"
                />

                {/* Info */}
                <div className="flex-1">
                    <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
                    <p className="text-orange-400 mb-2">⭐ {product.rating}</p>
                    <p className="text-3xl font-bold mb-4">₹{product.price}</p>
                    <p className="text-gray-600 mb-6">
                        High quality product with excellent features.
                        Free delivery available on this item.
                    </p>
                    <button
                        onClick={() => dispatch(addToCart(product))}
                        className="bg-[#FF9900] hover:bg-[#e88b00] px-8 py-3 rounded font-bold w-full">
                        Add to Cart
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ProductDetail;