function Footer() {
    return (
        <footer className="bg-[#131921] text-white mt-10">

            {/* Back to top */}
            <div
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="bg-[#232F3E] text-center py-3 cursor-pointer hover:bg-[#3a4553]">
                <p className="text-sm">Back to top</p>
            </div>

            {/* Links Section */}
            <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">

                {/* Column 1 */}
                <div>
                    <h3 className="font-bold mb-3">Get to Know Us</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li className="hover:text-white cursor-pointer">About Us</li>
                        <li className="hover:text-white cursor-pointer">Careers</li>
                        <li className="hover:text-white cursor-pointer">Press Releases</li>
                    </ul>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="font-bold mb-3">Connect with Us</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li className="hover:text-white cursor-pointer">Facebook</li>
                        <li className="hover:text-white cursor-pointer">Twitter</li>
                        <li className="hover:text-white cursor-pointer">Instagram</li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="font-bold mb-3">Make Money with Us</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li className="hover:text-white cursor-pointer">Sell on Amazon</li>
                        <li className="hover:text-white cursor-pointer">Affiliate Program</li>
                        <li className="hover:text-white cursor-pointer">Advertise</li>
                    </ul>
                </div>

                {/* Column 4 */}
                <div>
                    <h3 className="font-bold mb-3">Let Us Help You</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li className="hover:text-white cursor-pointer">Your Account</li>
                        <li className="hover:text-white cursor-pointer">Returns Centre</li>
                        <li className="hover:text-white cursor-pointer">Help</li>
                    </ul>
                </div>

            </div>

            {/* Bottom */}
            <div className="border-t border-gray-700 py-4 text-center">
                <p className="text-gray-400 text-sm">
                    © 2024 Amazon Clone. All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;