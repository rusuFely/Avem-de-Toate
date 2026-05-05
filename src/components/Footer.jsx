import { Link } from "react-router";
import { FaFacebook, FaInstagram, FaReddit } from "react-icons/fa";
import { AiFillCustomerService } from "react-icons/ai";
import { GiClothes } from "react-icons/gi";
import { MdMapsHomeWork, MdSportsBasketball  } from "react-icons/md";
import { TiAdjustBrightness } from "react-icons/ti";

export default function Footer() {
    const socialLinks = [
        { name: "Facebook", url: "https://facebook.com", icon: <FaFacebook /> },
        { name: "Instagram", url: "https://instagram.com", icon: <FaInstagram /> },
        { name: "Reddit", url: "https://reddit.com", icon: <FaReddit /> }
    ];

    return (
        <>
            <header className="bg-sky-950 pt-16 pb-8">
                <div className="max-w-[1400px] mx-auto px-6 text-white">
                    {/* footer top */}
                    <div className="grid mb-12 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <div className="flex flex-col gap-4">
                            <Link to="/" className="text-2xl font-bold focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                                Avem <span className="text-teal-400">de Toate</span>
                            </Link>
                            <p className="text-gray-400 text-sm">Magazin online unde gasesti produse pentru casa, moda, electronice si multe altele, intr-un singur loc.</p>
                            <div className="flex gap-3 mt-2">
                                {socialLinks.map((link) => (
                                <a href={link.url} target="_blank" key={link.name} className="p-2 rounded-lg hover:bg-teal-600 transition hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                                    {link.icon}
                                </a> 
                            ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">Navigare</h3>
                            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
                                <li><Link to="/" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Acasa</Link></li>
                                <li><Link to="/catalog" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Catalog</Link></li>
                                <li><Link to="/about-contacts" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Destre & Contacte</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">Categorii</h3>
                            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
                                <li><Link to="" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Electronice</Link></li>
                                <li><Link to="" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Moda</Link></li>
                                <li><Link to="" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Frumusete</Link></li>
                                <li><Link to="" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Casa & Gradina</Link></li>
                                <li><Link to="" className="hover:text-white transition hover:text-teal-600 focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Sport</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="text-gray-500 text-sm pt-6 border-t border-gray flex justify-center items-center">
                        <p className="text-center">&copy; {new Date().getFullYear()} Avem de Toate. Toate drepturile rezervate.</p>
                    </div>
                </div>
            </header>
        </>
    );
}