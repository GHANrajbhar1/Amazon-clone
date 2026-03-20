import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

function Cart({ setShowCart }) {
    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const navigate = useNavigate();

    return (
        <div className="max-w-4xl mx-auto px-4 py-6">
            <h2 className="text-2xl font-bold mb-4">🛒 Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className="text-gray-500">Cart is empty!</p>
            ) : (
                <>
                    {cartItems.map(item => (
                        <div key={item.id} className="bg-white p-4 mb-3 rounded shadow flex items-center gap-4">

                            {/* Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-20 h-20 object-contain"
                            />

                            {/* Info */}
                            <div className="flex-1">
                                <h3 className="font-medium">{item.title}</h3>
                                <p className="text-orange-500 font-bold">₹{item.price}</p>
                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={() => dispatch(removeFromCart(item.id))}
                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">
                                Remove
                            </button>

                        </div>
                    ))}

                    {/* Total */}
                    <div className="bg-white p-4 rounded shadow mt-4">
                        <p className="text-xl font-bold">Total: ₹{total}</p>
                        <button
                            onClick={() => {
                                setShowCart(false);
                                navigate('/checkout');
                            }}
                            className="mt-3 ml-3 bg-[#131921] text-white hover:bg-[#232F3E] px-6 py-2 rounded font-medium">
                            Proceed to Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;