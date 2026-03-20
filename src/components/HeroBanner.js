function HeroBanner() {
    return (
        <div className="bg-gradient-to-b from-[#131921] to-white">

            {/* Banner Image Area */}
            <div className="w-full h-[300px] bg-gradient-to-r from-[#232F3E] to-[#131921] flex items-center justify-center">
                <div className="text-center text-white">
                    <h1 className="text-4xl font-bold mb-4">Welcome to Amazon</h1>
                    <p className="text-xl mb-6">Discover great deals today</p>
                    <button className="bg-[#FF9900] text-black px-8 py-3 rounded font-bold hover:bg-[#e88b00]">
                        Shop Now
                    </button>
                </div>
            </div>

        </div>
    );
}

export default HeroBanner;