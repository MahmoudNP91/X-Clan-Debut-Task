function Header() {
    return (
        <nav className="w-full px-3 lg:px-10 py-3 flex items-center justify-between">
            <div className="logo">
                <img src="../public/generated-image.png" className="aspect-square" width="70" alt="Logo" />
            </div>
            <ul className="flex gap-5 lg:gap-15 overflow-auto justify-between text-xl font-bold lg:me-10">
                <li className="hover:text-gray-700"><a href="#">Support</a></li>
                <li className="hover:text-gray-700"><a href="#">About</a></li>
            </ul>
        </nav>
    )
}
export default Header;