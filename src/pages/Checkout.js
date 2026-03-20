import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

function Checkout() {
    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [ordered, setOrdered] = useState(false);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const handleOrder = () => {
        if (name && address && phone) {
            dispatch(clearCart());
            setOrdered(true);
        } else {
            alert('Please fill all fields!');
        }
    };

    if (ordered) {
        return (
            <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded shadow text-center">
                <h2 className="text-3xl mb-4">🎉</h2>
                <h2 className="text-2xl font-bold mb-2">Order Placed!</h2>
                <p className="text-gray-600 mb-6">Thank you for shopping with us!</p>
                <button
                    onClick={() => navigate('/')}
                    className="bg-[#FF9900] hover:bg-[#e88b00] px-8 py-2 rounded font-bold">
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6">Checkout</h2>

            <div className="flex gap-6">

                {/* Form */}
                <div className="flex-1 bg-white p-6 rounded shadow">
                    <h3 className="text-lg font-bold mb-4">Shipping Address</h3>

                    {/* Name */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border rounded p-2 outline-none focus:border-orange-400"
                            placeholder="Enter your name"
                        />
                    </div>

                    {/* Address */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Address</label>
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full border rounded p-2 outline-none focus:border-orange-400"
                            placeholder="Enter your address"
                            rows={3}
                        />
                    </div>

                    {/* Phone */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Phone</label>
                        <input
                            type="number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full border rounded p-2 outline-none focus:border-orange-400"
                            placeholder="Enter phone number"
                        />
                    </div>
                </div>

                {/* Order Summary */}
                <div className="w-72 bg-white p-6 rounded shadow h-fit">
                    <h3 className="text-lg font-bold mb-4">Order Summary</h3>
                    {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between mb-2 text-sm">
                            <span>{item.title} x{item.quantity}</span>
                            <span>₹{item.price * item.quantity}</span>
                        </div>
                    ))}
                    <hr className="my-3" />
                    <div className="flex justify-between font-bold">
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>
                    <button
                        onClick={handleOrder}
                        className="w-full mt-4 bg-[#FF9900] hover:bg-[#e88b00] py-2 rounded font-bold">
                        Place Order
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Checkout;