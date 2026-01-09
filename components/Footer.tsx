export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-white/10 text-gray-400 text-sm">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-white font-bold mb-4">Dell G15</h3>
                        <p className="mb-4">Engineered for gaming excellence.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Shop</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Gaming Laptops</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Alienware</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Monitors</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Support</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Drivers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Manuals</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Sale</a></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© 2024 Dell Inc. All rights reserved.</p>
                    <p className="text-xs text-gray-500">
                        Specs vary by region and configuration. All features subject to change.
                    </p>
                </div>
            </div>
        </footer>
    );
}
