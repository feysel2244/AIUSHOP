import { Link, useLocation } from "react-router-dom";

const CONTENT: Record<string, { title: string; intro: string; sections: { heading: string; text: string }[] }> = {
  "/about": {
    title: "About AIU Market",
    intro: "AIU Market is the campus marketplace for Albukhary International University students to buy, sell, and discover products and services from their peers.",
    sections: [
      { heading: "Built for campus life", text: "Use this space to describe why AIU Market exists and how it helps students." },
      { heading: "For students, by students", text: "Edit this paragraph later with your preferred story, values, or marketplace guidelines." },
    ],
  },
  "/how-it-works": {
    title: "How It Works",
    intro: "A simple campus marketplace experience for buyers and sellers.",
    sections: [
      { heading: "1. Browse", text: "Find products and services listed by approved student sellers." },
      { heading: "2. Order", text: "Open a listing, choose the available option, and place your order or service request." },
      { heading: "3. Coordinate", text: "Use the seller's contact details to arrange pickup, delivery, timing, and payment." },
      { heading: "4. Review", text: "After a completed order, share your experience to help other students." },
    ],
  },
  "/contact": {
    title: "Contact",
    intro: "Need help with an order, listing, account, or seller application?",
    sections: [
      { heading: "Marketplace Support", text: "Replace this text with your support email, office location, or preferred contact method." },
      { heading: "Seller Support", text: "Replace this text with seller-specific support instructions." },
    ],
  },
  "/terms": {
    title: "Terms of Use",
    intro: "These terms explain the basic rules for using AIU Market.",
    sections: [
      { heading: "Marketplace use", text: "Replace this placeholder with your final marketplace terms and acceptable-use rules." },
      { heading: "Listings and transactions", text: "Replace this placeholder with your final seller, buyer, payment, and transaction responsibilities." },
      { heading: "Account responsibility", text: "Replace this placeholder with your final account and conduct requirements." },
    ],
  },
  "/privacy": {
    title: "Privacy Policy",
    intro: "This page explains how information is handled when you use AIU Market.",
    sections: [
      { heading: "Information we collect", text: "Replace this placeholder with the categories of information your platform collects." },
      { heading: "How information is used", text: "Replace this placeholder with your final purposes for using account and marketplace information." },
      { heading: "Your choices", text: "Replace this placeholder with your final privacy rights and contact instructions." },
    ],
  },
};

export default function SupportPage() {
  const { pathname } = useLocation();
  const page = CONTENT[pathname] ?? CONTENT["/about"];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="bg-white rounded-2xl border border-stone-100 p-6 md:p-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1C3270] mb-3">AIU Market</p>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4" style={{ fontFamily: "Lora, serif" }}>{page.title}</h1>
          <p className="text-stone-600 leading-7 mb-8">{page.intro}</p>
          <div className="space-y-7">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-stone-900 mb-2">{section.heading}</h2>
                <p className="text-sm text-stone-600 leading-7">{section.text}</p>
              </section>
            ))}
          </div>
          <Link to="/" className="inline-block mt-10 text-sm font-medium text-[#1C3270] hover:underline">← Back to marketplace</Link>
        </div>
      </div>
    </div>
  );
}
