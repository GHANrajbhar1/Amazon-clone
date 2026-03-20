import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

function ProductCard({ id, title, price, image, rating }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleAddToCart = () => {
        dispatch(addToCart({ id, title, price, image, rating }));
    };

    return (
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">

            {/* Product Image */}
            <img
                src={image}
                alt={title}
                onClick={() => navigate(`/product/${id}`)}
                className="w-full h-[200px] object-contain"
            />

            {/* Product Info */}
            <div className="mt-2">
                <h3
                    onClick={() => navigate(`/product/${id}`)}
                    className="text-sm font-medium line-clamp-2 hover:text-orange-500 cursor-pointer">
                    {title}
                </h3>

                {/* Rating */}
                <p className="text-orange-400 text-sm mt-1">⭐ {rating}</p>

                {/* Price */}
                <p className="text-lg font-bold mt-1">₹{price}</p>

                {/* Button */}
                <button
                    onClick={handleAddToCart}
                    className="w-full mt-2 bg-[#FF9900] hover:bg-[#e88b00] py-1 rounded text-sm font-medium">
                    Add to Cart
                </button>

            </div>
        </div>
    );
}

export default ProductCard;