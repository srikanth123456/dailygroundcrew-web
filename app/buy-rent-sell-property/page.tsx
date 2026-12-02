import type { Metadata } from "next";
import Link from "next/link";
import { Home, CheckCircle, MapPin, Users, Building2, Landmark } from "lucide-react";
import AppImage from "@/components/ui/AppImage";
import ServicePageLayout from "@/components/seo/ServicePageLayout";
import FaqAccordion from "@/components/ui/FaqAccordion";
import AppDownloadCTA from "@/components/ui/AppDownloadCTA";

export const metadata: Metadata = {
  title: "Buy, Rent & Sell Property in India — No Broker, Direct Owners | DailyGroundCrew",
  description:
    "List your plot, flat, villa or commercial space for free and connect directly with buyers and tenants. No broker commission. Available across Hyderabad, Bangalore, Chennai, Mumbai & more.",
  keywords: [
    "buy property India",
    "sell property without broker",
    "property for rent India",
    "plots for sale",
    "flats for sale India",
    "real estate app India",
    "property listing app",
    "sell flat without agent",
    "buy land for construction",
    "no broker property",
  ],
  alternates: { canonical: "https://www.dailygroundcrew.com/buy-rent-sell-property" },
  openGraph: {
    title: "Buy, Rent & Sell Property in India — No Broker | DailyGroundCrew",
    description: "Free property listings in India. Connect directly with buyers and tenants — no broker commission. Post plots, flats, villas and commercial spaces.",
    url: "https://www.dailygroundcrew.com/buy-rent-sell-property",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Property Buy, Rent & Sell Marketplace",
  serviceType: "Real Estate Listing Platform",
  provider: { "@id": "https://www.dailygroundcrew.com/#org" },
  areaServed: { "@type": "Country", "name": "India" },
  description:
    "Free property listing platform for buyers, sellers and tenants across India. No broker commission — connect directly with owners.",
  url: "https://www.dailygroundcrew.com/buy-rent-sell-property",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: "Free to list and browse" },
};

const PROPERTY_TYPES = [
  "Residential plots and open land",
  "Apartments and flats — 1BHK to 4BHK+",
  "Independent houses and villas",
  "Commercial spaces and shops",
  "Agricultural and farm land",
  "Under-construction and ready-to-move properties",
];

const CITIES = [
  "Hyderabad", "Bangalore", "Chennai", "Mumbai",
  "Pune", "Delhi NCR", "Ahmedabad", "Kolkata",
  "Visakhapatnam", "Coimbatore",
];

const USER_TYPES = [
  {
    icon: Landmark,
    title: "Contractors & Builders",
    desc: "Find open plots and land to start new construction projects. Buy land, build and sell — all on one platform.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Users,
    title: "Workers & Daily Wage Earners",
    desc: "Find affordable rooms and rental flats near your work site. Connect directly with landlords — no agent fee.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Building2,
    title: "Property Owners & Investors",
    desc: "List your property for free and receive genuine enquiries from buyers or tenants in your city within hours.",
    color: "bg-purple-50 text-purple-600",
  },
];

const BROKER_BENEFITS = [
  "Zero commission — keep 100% of your sale or rental price",
  "Direct calls and messages from verified buyers and tenants",
  "List your property in minutes — no paperwork or agency visits",
  "No lock-in period — edit, pause or remove your listing anytime",
  "Reach construction professionals actively looking to buy land",
];

const FAQS = [
  {
    q: "How do I list my property for sale or rent?",
    a: "Open the Property section in the app, tap Post Property, add photos, price, location and details (BHK, area, sale or rent), and your listing goes live immediately to buyers and tenants browsing your city.",
  },
  {
    q: "Is listing a property free?",
    a: "Yes, posting a property listing on DailyGroundCrew is completely free. You receive enquiries directly from interested buyers or tenants via call or in-app message — with zero platform commission.",
  },
  {
    q: "Can I buy land or plots for construction through the platform?",
    a: "Yes. Browse plots and open land listings by city and size — many users post land specifically for new construction, which pairs well with our Bulk Construction Contracts feature once you're ready to build.",
  },
  {
    q: "How do I contact a seller or owner?",
    a: "Each listing has a 'View Details' option showing contact details. You can call or message the owner directly to schedule a visit, negotiate price and close the deal — DailyGroundCrew doesn't mediate the transaction.",
  },
  {
    q: "Is there a broker fee or commission on DailyGroundCrew?",
    a: "No. DailyGroundCrew charges zero broker commission or platform fees. Buyers and sellers deal directly with each other — you save the typical 1–2% broker commission on every transaction.",
  },
  {
    q: "How do I find plots for sale near a construction site?",
    a: "Use the location filter in the Property section of the app to search within a specific city or area. You can filter by property type (plot/land) and sort by distance to find land closest to your project site.",
  },
  {
    q: "Can I list a property in multiple cities?",
    a: "Yes. If you own properties in different cities, post each as a separate listing with the correct city and location. Each listing reaches buyers and tenants browsing that specific city.",
  },
  {
    q: "What documents do I need to list a property?",
    a: "No documents are required to post a listing. Simply add photos, price, location and a description. Buyers will request documents (sale deed, encumbrance certificate, etc.) directly when they're seriously interested.",
  },
  {
    q: "Is DailyGroundCrew available in Hyderabad?",
    a: "Yes. DailyGroundCrew is available across Hyderabad, Bangalore, Chennai, Mumbai, Pune, Delhi NCR, Ahmedabad, Kolkata, Visakhapatnam, Coimbatore and all major Indian cities. Download the app and set your city to browse local listings.",
  },
  {
    q: "Can I negotiate price directly with the seller?",
    a: "Yes. DailyGroundCrew connects you directly with the property owner — no middleman. You can call, chat and negotiate price, payment terms and possession date directly with the seller or landlord.",
  },
  {
    q: "How is DailyGroundCrew different from MagicBricks or 99acres?",
    a: "DailyGroundCrew is built specifically for India's construction ecosystem — contractors, builders, workers and site managers. Unlike MagicBricks or 99acres, it's completely free to list with no broker involvement, and it pairs property listings with construction services like labour hiring, equipment rental and cost estimation.",
  },
  {
    q: "Can contractors list land for sale after a project is completed?",
    a: "Yes. After completing a construction project, contractors often sell the developed property or remaining land. Post it as a listing in the Property section and reach buyers who are already active in the construction space.",
  },
];

export default function PropertyPage() {
  return (
    <ServicePageLayout pageTitle="Buy, Rent & Sell Property" path="/buy-rent-sell-property">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <section className="container-xl py-10 md:py-16">

        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <span className="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-sm font-semibold rounded-full mb-3">
              Property Marketplace · No Broker
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary leading-tight mb-4">
              Buy, Rent & Sell Property in India — Direct Owners, Zero Commission
            </h1>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Post your plot, flat, villa or commercial space for free and connect directly with
              genuine buyers or tenants. No broker fee, no middleman — DailyGroundCrew puts you
              in direct contact with serious enquiries across India.
            </p>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden">
            <AppImage
              src="/assets/property-buy-rent-sell.png"
              width={800}
              height={500}
              alt="Buy, rent and sell residential and commercial property in India without broker"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Property Types */}
        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold text-primary mb-4">Property Types Listed</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {PROPERTY_TYPES.map(item => (
              <li key={item} className="flex items-start gap-2.5 text-gray-700">
                <Home className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" aria-hidden />
                <span className="text-sm md:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Why no broker */}
        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold text-primary mb-2">Why List Without a Broker?</h2>
          <p className="text-gray-600 mb-4 text-sm md:text-base">
            Traditional brokers charge 1–2% commission on every sale and ₹5,000–₹20,000 on rentals.
            On DailyGroundCrew, listing and finding property is 100% free — you deal directly with
            the owner and keep every rupee.
          </p>
          <ul className="space-y-2.5">
            {BROKER_BENEFITS.map(item => (
              <li key={item} className="flex items-start gap-2.5 text-gray-700">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" aria-hidden />
                <span className="text-sm md:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Who uses it */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-primary mb-6">Who Uses DailyGroundCrew for Property?</h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl">
            {USER_TYPES.map(u => (
              <div key={u.title} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${u.color}`}>
                  <u.icon className="w-5 h-5" aria-hidden />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{u.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cities */}
        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold text-primary mb-2">Cities Where You Can List Property</h2>
          <p className="text-gray-600 text-sm md:text-base mb-4">
            DailyGroundCrew is active across all major Indian cities. Post your property and
            reach buyers or tenants in your area instantly.
          </p>
          <div className="flex flex-wrap gap-2">
            {CITIES.map(city => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-xl text-sm font-medium"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden />
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold text-primary mb-4">How It Works</h2>
          <ol className="space-y-3">
            {[
              "Download the app and go to the Property section",
              "Tap Post Property — add photos, price, location and type",
              "Receive direct calls and messages from interested buyers or tenants",
              "Show the property, negotiate price and close the deal yourself",
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-gray-700">
                <span className="w-6 h-6 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Explore more */}
        <div className="mt-12 max-w-3xl">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Explore More Services</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/construction-contracts" className="px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-gray-700 transition-colors">Bulk Construction Contracts</Link>
            <Link href="/construction-estimator" className="px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-gray-700 transition-colors">Construction Cost Estimator</Link>
            <Link href="/hire-construction-workers" className="px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-gray-700 transition-colors">Hire Construction Workers</Link>
            <Link href="/construction-equipment-rental" className="px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-gray-700 transition-colors">Rent Construction Equipment</Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12">
          <FaqAccordion faqs={FAQS} />
        </div>

        <div className="mt-12">
          <AppDownloadCTA text="Download the app to post or browse property listings across India — free, no broker." />
        </div>

      </section>
    </ServicePageLayout>
  );
}
