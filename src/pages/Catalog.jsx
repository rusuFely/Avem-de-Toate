import Header from "../components/Header"
import Footer from "../components/Footer"
import { FaCartArrowDown } from "react-icons/fa";
import { MdEuroSymbol } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { IoMdStar } from "react-icons/io";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Catalog() {
    const apiUrl = "https://fakestoreapi.com/products";
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        axios.get(apiUrl)
            .then((res) => setProducts(res.data))
            .finally(() => { setLoading(false) })
    }, []);

    const categories = ["All"];
    products.forEach((item) => {
        if (!categories.includes(item.category)){
            categories.push(item.category);
        }
    })

    const filteredProducts = products.filter((item) => {
        if(category === "All"){
            return true;
        }
        return item.category === category;
    });
    
    return(
        <>
            <Header />
            <div className="bg-gray-50">
                {loading && (<p className="text-center py-10 text-gray-600">Se încarcă produsele...</p>)}

                <div className="max-w-[1400px] mx-auto px-6 py-10">
                    <h1 className="text-3xl font-bold mb-6 text-gray-900">Catalog produse</h1>

                    <div className="mb-10 flex justify-end">
                        <select value={category} onChange={(e) => setCategory(e.target.value)} 
                        className="border border-gray-300 bg-white px-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-400">
                            {categories.map((cat, indx) => (
                                <option value={cat} key={indx}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300 flex flex-col group">

                                <div className="bg-gray-100 h-48 flex items-center justify-center p-4">
                                    <img src={product.image} alt={product.title} className="h-full object-contain group-hover:scale-105 transition"/>
                                </div>

                                <div className="p-4 flex flex-col flex-grow">
                                    <h3 className="text-sm text-gray-800 line-clamp-2 mb-2">{product.title}</h3>
                                    <div className="flex items-center gap-1 text-lg font-semibold text-gray-900 mb-2">
                                        {product.price}<MdEuroSymbol />
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                                        <span className="flex items-center gap-1">{product.rating.rate}<IoMdStar /></span>
                                        <span>({product.rating.count})</span>
                                    </div>

                                    <div className="flex items-center gap-2 mt-auto">
                                        <button onClick={() => setSelectedProduct(product)} className="flex-1 border border-gray-800 text-gray-800 py-2 rounded-lg text-sm hover:bg-gray-900 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-gray-900">
                                            Detalii
                                        </button>
                                        <button className="p-2 rounded-lg bg-gray-900 text-white hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-gray-900">
                                            <FaCartArrowDown />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {selectedProduct && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-2xl w-[400px] relative">
                        <button onClick={() => setSelectedProduct(null)} className="absolute top-2 right-3 text-black"><RxCross1 /></button>
                        <img src={selectedProduct.image} alt={selectedProduct.title} className="h-40 mx-auto object-contain mb-4"/>
                        <h2 className="font-bold mb-2">{selectedProduct.title}</h2>
                        <p className="text-sm text-gray-600 mb-3">{selectedProduct.description}</p>
                        <p className="font-bold flex items-center gap-2">{selectedProduct.price}<MdEuroSymbol /></p>
                    </div>
                </div>
            )}
            <Footer />
        </>
    );
}

// Creati un nou proiect de React pentru magazinul "Avem de toate". 
// Creati 3 pagini pentru magazin: 1. Pagina principala. 2. Pagina catalog. 3. Pagina despre si contacte
// Pe pagina 1 si 2, afisati un continut la alegere, care contine imagini, iconite, texte, formulare, linkuri si butoane.
// Pe pagina catalog, afisati frumos produsele din acest API: https://fakestoreapi.com/products

// [
//   {
//     "id": 1,
//     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     "price": 109.95,
//     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//     "rating": {
//       "rate": 3.9,
//       "count": 120
//     }
//   },