import { Link } from "react-router";
import { VscExtensions, VscAccount } from "react-icons/vsc";
import { IoHomeOutline as Home, IoInformationCircleOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

export default function Header() {
    return (
        <header className="py-5 border-b bg-white">
            <div className="max-w-[1400px] mx-auto px-10 flex items-center justify-between gap-10">
                <Link to="/" className="text-2xl font-bold text-sky-950 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                    Avem <span className="text-teal-600">de Toate</span>
                </Link>

                <nav className="hidden lg:flex items-center gap-10">
                    <Link to="/" className="flex items-center gap-2 text-lg font-medium text-teal-900 cursor-pointer hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                        <Home /> Acasa
                    </Link>
                    <Link to="/catalog" className="flex items-center gap-2 text-lg font-medium text-teal-900 cursor-pointer hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                        <VscExtensions /> Catalog
                    </Link>
                    <Link to="/about-contacts" className="flex items-center gap-2 text-lg font-medium text-teal-900 cursor-pointer hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                        <IoInformationCircleOutline /> Despre
                    </Link>
                </nav>

                <div className="relative hidden md:block">
                    <input type="text" placeholder="Cauta produse..." className="px-4 py-2 rounded-xl border w-[250px] hover:border-teal-500 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500"/>
                    <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-gray-500" />
                </div>

                <div className="flex items-center gap-4 text-xl text-gray-700">
                    <Link to="/" className="cursor-pointer hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500"><VscAccount /></Link>
                    <Link to="/" className="cursor-pointer hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500"><FaRegHeart /></Link>
                    <Link to="/" className="cursor-pointer hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500"><MdOutlineShoppingCart /></Link>
                </div>

            </div>
        </header>
    );
}