import { Link } from "react-router";
import Header from "../components/Header"
import Footer from "../components/Footer";
import introImg from "../assets/intro.png"
import { GrDeliver } from "react-icons/gr";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { RiArrowGoBackLine } from "react-icons/ri";
import { RxPeople } from "react-icons/rx";
import { IoMdArrowForward } from "react-icons/io";
import { AiFillCustomerService } from "react-icons/ai";
import { GiClothes } from "react-icons/gi";
import { MdMapsHomeWork, MdSportsBasketball, MdOutlineToys   } from "react-icons/md";
import { TiAdjustBrightness } from "react-icons/ti";

export default function Home() {
    const hero = [
        {
            icon: <GrDeliver />,
            title: "Livrare rapida",
            span: "2-4 zile lucratoare"
        },
        {
            icon: <IoShieldCheckmarkOutline />,
            title: "Plati sigure",
            span: "100% securizate"
        },
        {
            icon: <RiArrowGoBackLine />,
            title: "Retur simplu",
            span: "in 14 zile"
        }
    ];

    const categories = [
            {name: "Electronice", url: "/electronics", icon: <AiFillCustomerService /> },
            {name: "Moda", url: "/fashion", icon: <GiClothes /> },
            {name: "Frumusete", url: "/beauty", icon: <TiAdjustBrightness /> },
            {name: "Casa & Gradina", url: "/home-garden", icon: <MdMapsHomeWork /> },
            {name: "Sport", url: "/sport", icon: <MdSportsBasketball /> },
            {name: "Jucarii & Copii", url: "/toys-kids", icon: <MdOutlineToys /> }
        ];

    return(
        <>
            <Header />
            <section style={{backgroundImage: `url(${introImg})`}} className="bg-cover bg-center w-full min-h-[80vh] flex items-center mb-10">
                <div className="max-w-[1400px] mx-auto px-6 w-full flex justify-between gap-10 flex-col">

                    <h1 className="text-sky-950 font-bold text-7xl">Avem de Toate, <br /><span className="text-teal-600">pentru toate!</span></h1>
                    <p className="text-gray-600 leading-7">Descopera mii de produse utile pentru casa, gradina, electronice, moda, <br /> sport, frumusete si multe altele.</p>

                    <div className="hidden sm:flex flex-wrap gap-6">
                        {hero.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 bg-white p-2 rounded-xl">
                                <div className="text-2xl text-teal-600 p-2 bg-violet-50 rounded-xl text-violet-500">
                                    {item.icon}
                                </div>
                                <div className="text-sm font-semibold text-sky-900">
                                    <h3>{item.title}</h3>
                                    <span className="text-xs text-gray-400">{item.span}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-4 mt-4">
                        <a href="/catalog" className="bg-teal-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 text-center hover:bg-teal-700 transition focus:outline-none focus:ring-2 focus:ring-teal-500">Vezi catalogul<IoMdArrowForward /></a>
                        <a href="/about-contacts" className="border border-teal-600 text-teal-600 px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-teal-50 transition focus:outline-none focus:ring-2 focus:ring-teal-500">Despre noi<RxPeople /></a>
                    </div>
                </div>
            </section>

            <section className="w-full mb-20">
                <div className="max-w-[1400px] mx-auto px-6 w-full">
                    <div className="grid mb-10 md:grid-cols-2 lg:grid-cols-6 gap-10">
                        {categories.map((link) => (
                            <a href={link.url} key={link.name} className="p-2 text-md font-medium shadow-sm shadow-teal-600 rounded-xl flex items-center gap-3 flex-col hover:bg-teal-600 hover:text-white hover:shadow-none focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">
                                {link.icon}{link.name}
                            </a> 
                        ))}
                    </div>
                </div>
            </section>

            <section className="w-full mb-10">
                <div className="max-w-[1400px] mx-auto px-6 w-full">
                    <h2 className="text-sky-950 font-bold mb-5 text-4xl">Despre Noi</h2>
                    <p className="text-gray-600 mb-6">"Avem de Toate" este magazinul online unde gasesti produse pentru orice ai nevoie. De la electronice la fashion si casa, totul intr-un singur loc.</p>
                    <Link to="/about-contacts" className="flex items-center justify-center gap-2 text-teal-600 font-semibold hover:underline focus:outline-2 focus:outline-offset-2 focus:outline-teal-500">Afla mai mult<IoMdArrowForward /></Link>
                </div>
            </section>

            <section className="w-full bg-gray-100 mb-10">
                <div className="max-w-[1400px] mx-auto px-6 w-full py-16 text-center">
                    <h2 className="mb-4 font=bold text-4xl">Aboneaza-te pentru a afla ultimele noutati!</h2>
                    <p className="text-gray-600 mb-6">Primeste oferte si noutati direct pe email.</p>
                    <div className="flex items-center justify-center gap-2">
                        <input type="email" placeholder="Introduceti email..." className="px-4 py-2 rounded-xl border w-[250px] hover:border-teal-500 hover:bg-white focus:outline-2 focus:outline-offset-2 focus:outline-teal-500" />
                        <button className="outline-none border-none bg-teal-600 text-white px-6 py-2 rounded-xl hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500">Aboneaza-te</button>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

// Creati un nou proiect de React pentru magazinul "Avem de toate". 
// Creati 3 pagini pentru magazin: 1. Pagina principala. 2. Pagina catalog. 3. Pagina despre si contacte
// Pe pagina 1 si 2, afisati un continut la alegere, care contine imagini, iconite, texte, formulare, linkuri si butoane.
// Pe pagina catalog, afisati frumos produsele din acest API: https://fakestoreapi.com/products