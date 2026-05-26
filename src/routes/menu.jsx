import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import coldbrew from "@/assets/coldbrew.jpg";
import pasta from "@/assets/pasta.jpg";
import mocha from "@/assets/mocha.jpg";
import g1 from "@/assets/g1.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
export const Route = createFileRoute("/menu")({
    head: () => ({
        meta: [
            { title: "Menu — Trio Delight" },
            { name: "description", content: "Coffee, desserts, pasta, pizza, beverages and breakfast — crafted daily at Trio Delight." },
        ],
    }),
    component: MenuPage,
});
const data = {
    Coffee: [
        { name: "Signature Cold Brew", price: "₹715", desc: "18-hour steep · velvet body", img: coldbrew },
        { name: "Hazelnut Mocha", price: "₹638", desc: "House praline · single origin", img: mocha },
        { name: "Flat White", price: "₹462", desc: "Double ristretto · silky microfoam", img: g5 },
        { name: "Matcha Latte", price: "₹594", desc: "Ceremonial grade · stone milled", img: g6 },
    ],
    Desserts: [
        { name: "Gold Lava Cake", price: "₹1,210", desc: "Valrhona · 24k gold leaf", img: g1 },
        { name: "Tiramisu Royale", price: "₹1,045", desc: "Mascarpone · espresso · cocoa", img: mocha },
        { name: "Crème Brûlée", price: "₹880", desc: "Madagascan vanilla · torched crust", img: g5 },
    ],
    Pasta: [
        { name: "Truffle Tagliolini", price: "₹1,980", desc: "Hand-rolled · black truffle", img: pasta },
        { name: "Wild Mushroom Ravioli", price: "₹1,760", desc: "Porcini · sage butter", img: pasta },
        { name: "Lobster Linguine", price: "₹2,640", desc: "Cornish lobster · bisque", img: pasta },
    ],
    Pizza: [
        { name: "Margherita d'Oro", price: "₹1,540", desc: "San Marzano · buffalo mozzarella", img: g3 },
        { name: "Tartufo Bianco", price: "₹2,420", desc: "White truffle · fior di latte", img: g3 },
        { name: "Diavola Reale", price: "₹1,870", desc: "Spicy ndjua · stracciatella", img: g3 },
    ],
    Beverages: [
        { name: "Elderflower Spritz", price: "₹935", desc: "Sparkling · cucumber · mint", img: coldbrew },
        { name: "Fig & Honey Soda", price: "₹660", desc: "House-made syrup · lime", img: coldbrew },
        { name: "Iced Matcha", price: "₹638", desc: "Stone milled · oat", img: g6 },
    ],
    Breakfast: [
        { name: "Avocado Royale", price: "₹1,320", desc: "Sourdough · poached egg · chili", img: g4 },
        { name: "Almond Croissant", price: "₹528", desc: "House-laminated · 81-hour", img: g5 },
        { name: "Truffle Shakshuka", price: "₹1,650", desc: "Slow eggs · black truffle", img: g4 },
    ],
};
const cats = Object.keys(data);
function MenuPage() {
    const [cat, setCat] = useState(cats[0]);
    return (_jsx("div", { className: "pt-40 pb-24 px-6", children: _jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 The Menu \u00B7" }), _jsx("h1", { className: "mt-5 font-display text-6xl md:text-7xl", children: "A Composed Selection" }), _jsx("p", { className: "mt-6 text-muted-foreground", children: "Seasonal, sourced, and served with intention." })] }), _jsx("div", { className: "mt-16 flex flex-wrap justify-center gap-2 sticky top-20 z-30 glass-strong rounded-full p-2 mx-auto w-fit", children: cats.map((c) => (_jsx("button", { onClick: () => setCat(c), className: `px-5 py-2.5 text-xs uppercase tracking-[0.25em] rounded-full transition-all duration-500 ${cat === c ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-cream"}`, children: c }, c))) }), _jsx(motion.div, { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3", children: data[cat].map((item) => (_jsxs("article", { className: "group bg-card border border-border/50 hover:border-primary/40 transition-all duration-500 overflow-hidden", children: [_jsx("div", { className: "aspect-[4/3] overflow-hidden", children: _jsx("img", { src: item.img, alt: item.name, loading: "lazy", width: 1024, height: 768, className: "h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" }) }), _jsxs("div", { className: "p-6 flex justify-between items-start gap-4", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-display text-2xl", children: item.name }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: item.desc })] }), _jsx("span", { className: "text-primary font-medium whitespace-nowrap", children: item.price })] })] }, item.name))) }, cat)] }) }));
}
