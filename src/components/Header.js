import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Header({ setShowCart, showCart }) {
    const cartItems = useSelector(state => state.cart.items);
    const navigate = useNavigate();
    const user = localStorage.getItem('user'); return (
        <nav className="bg-[#131921]">

            {/* Row 1 */}
            <div className="px-4 py-2 flex items-center gap-4">

                {/* Logo */}
                <div
                    onClick={() => setShowCart(false)}
                    className="text-white text-2xl font-bold border border-transparent hover:border-white px-2 py-1 cursor-pointer">
                    amazon
                </div>

                {/* Search Bar */}
                <div className="flex flex-1">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full p-2 text-black outline-none rounded-l"
                    />
                    <button className="bg-[#FF9900] px-4 rounded-r hover:bg-[#e88b00]">
                        🔍
                    </button>
                </div>

                {/* Account */}
                <div
                    onClick={() => navigate('/login')}
                    className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">
                    <p className="text-xs">Hello, {user ? user : 'Sign in'}</p>
                    <p className="font-bold">Account & Lists</p>
                </div>

                {/* Returns */}
                <div className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">
                    <p className="text-xs">Returns</p>
                    <p className="font-bold">& Orders</p>
                </div>

                {/* Cart */}
                <div
                    onClick={() => setShowCart(!showCart)}
                    className="text-white flex items-center cursor-pointer hover:border hover:border-white px-2 py-1">
                    <span className="text-2xl">🛒</span>
                    <span className="font-bold ml-1">Cart</span>
                    {cartItems.length > 0 && (
                        <span className="bg-[#FF9900] text-black rounded-full w-5 h-5 flex items-center justify-center text-xs ml-1 font-bold">
                            {cartItems.length}
                        </span>
                    )}
                </div>

            </div>

            {/* Row 2 */}
            <div className="bg-[#232F3E] px-4 py-1 flex items-center gap-4">
                <span className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">☰ All</span>
                <span className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">Today's Deals</span>
                <span className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">Electronics</span>
                <span className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">Fashion</span>
                <span className="text-white text-sm cursor-pointer hover:border hover:border-white px-2 py-1">Books</span>
            </div>

        </nav>
    );
}

export default Header;