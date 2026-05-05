import { Link } from "react-router";
import Header from "../components/Header"
import Footer from "../components/Footer"
import { FaTruck, FaShieldAlt, FaUndo, FaHeadset, FaTags, FaClock, FaBoxOpen, FaCreditCard, FaStar, FaGlobe } from "react-icons/fa";



export default function AboutContacts() {
    const advantages = [
        {
            id: 1,
            icon: <FaTruck />,
            text: "Comenzile sunt procesate rapid și livrate în 2-4 zile lucrătoare, pentru ca tu să primești produsele fără întârzieri."
        },
        {
            id: 2,
            icon: <FaShieldAlt />,
            text: "Toate tranzacțiile sunt protejate prin sisteme moderne de securitate, garantând siguranța datelor tale."
        },
        {
            id: 3,
            icon: <FaUndo />,
            text: "Poți returna produsele în termen de 14 zile, fără proceduri complicate și fără stres."
        },
        {
            id: 4,
            icon: <FaHeadset />,
            text: "Echipa noastră este disponibilă pentru a te ajuta cu orice întrebare sau problemă, oricând ai nevoie."
        },
        {
            id: 5,
            icon: <FaTags />,
            text: "Oferim produse pentru toate bugetele, cu promoții constante și reduceri atractive."
        },
        {
            id: 6,
            icon: <FaClock />,
            text: "Găsești totul într-un singur loc, fără să mai pierzi timp căutând pe mai multe site-uri."
        },
        {
            id: 7,
            icon: <FaBoxOpen />,
            text: "De la electronice la modă și produse pentru casă, ai acces la o selecție diversificată."
        },
        {
            id: 8,
            icon: <FaCreditCard />,
            text: "Poți plăti rapid și ușor folosind cardul sau alte metode disponibile."
        },
        {
            id: 9,
            icon: <FaStar />,
            text: "Selectăm produse verificate pentru a oferi o experiență de cumpărare sigură și satisfăcătoare."
        },
        {
            id: 10,
            icon: <FaGlobe />,
            text: "Magazinul este disponibil oricând, de oriunde, direct de pe telefon sau desktop."
        }
    ];

    return(
        <>
            <Header />
                <section className="w-full mb-5 mt-15">
                    <div className="max-w-[1400px] mx-auto px-6 w-full">
                        <h1 className="text-sky-950 font-bold text-7xl mb-8">Bine ati venit!</h1>
                        <p className="text-gray-600 mb-6">
                            "Avem de Toate" este un magazin online creat pentru a simplifica modul in care oamenii isi fac 
                            cumparaturile zilnice. Am adunat intr-un singur loc produse din categorii variate – de la electronice si 
                            moda pana la articole pentru casa si gradina – astfel incat sa nu mai fie nevoie sa cauti pe mai multe site-uri.
                        </p>
                        <p className="text-gray-600 mb-6">
                            Ne concentram pe o experienta rapida si intuitiva, unde fiecare produs este usor de gasit si de comandat. 
                            Credem in calitate, transparenta si servicii de incredere, motiv pentru care selectam atent produsele si 
                            colaboram cu furnizori verificati.
                        </p>
                        <p className="text-gray-600 mb-6">
                            Pentru noi, fiecare client conteaza, iar scopul nostru este sa oferim nu doar produse, ci si o experienta 
                            placuta de cumparare. De la procesul simplu de comanda pana la livrarea rapida, incercam sa facem fiecare etapa 
                            cat mai confortabila.
                        </p>
                        <p className="text-gray-600 mb-6">
                            "Avem de Toate" inseamna diversitate, accesibilitate si solutii pentru orice nevoie, intr-un singur loc.
                        </p>
                    </div>
                </section>

                <section className="w-full mb-10 mt-10 py-6">
                    <div className="max-w-[1400px] mx-auto px-6 w-full">
                        <h2 className="text-sky-950 font-bold mb-5 text-4xl">Avantajele noastre</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {advantages.map((item) => (
                                <div key={item.id} className="p-5 border-2 border-dashed rounded-2xl flex flex-col gap-4 bg-olive-100">
                                    <div className="text-3xl text-teal-600">{item.icon}</div>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="w-full mb-10 mt-10 py-6 bg-gray-100">
                    <div className="max-w-[1400px] mx-auto px-6 w-full">
                        <h2 className="text-sky-950 font-bold mb-5 text-4xl">Contacteaza-ne</h2>
                        <span className="text-gray-600 mb-10">Ai intrebari sau sugestii? Trimite-ne un mesaj.</span>
                        <form className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4 items-start">
                            <input type="text" placeholder="Numele tau" required className="h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500" />
                            <input type="email" placeholder="Email-ul tau" required className="h-12 px-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500" />
                            <textarea name="message" placeholder="Mesajul tau" required className="h-12 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"></textarea>
                            <button type="submit" className="bg-teal-600 text-white px-6 h-12 rounded-xl text-center hover:bg-teal-700 transition focus:outline-none focus:ring-2 focus:ring-teal-500">Trimite mesajul</button>
                        </form>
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