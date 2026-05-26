import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Coffee, Leaf, Sparkles, Clock, Star, ChevronRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import coldbrew from "@/assets/coldbrew.jpg";
import pasta from "@/assets/pasta.jpg";
import mocha from "@/assets/mocha.jpg";
import experience from "@/assets/experience.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import { Reveal } from "@/components/site/Reveal";
export const Route = createFileRoute("/")({
    head: () => ({
        meta: [
            { title: "Trio Delight — Where Coffee Meets Experience" },
            { name: "description", content: "A cinematic luxury café in Soho. Signature cold brews, truffle pasta, and ambience that lingers." },
            { property: "og:title", content: "Trio Delight — Where Coffee Meets Experience" },
            { property: "og:description", content: "Crafted beverages, artisan food, and unforgettable ambience." },
        ],
    }),
    component: HomePage,
});
const specials = [
    { name: "Signature Cold Brew", price: "₹715", img: coldbrew, desc: "Slow-steeped 18 hours. Velvet body, dark chocolate finish." },
    { name: "Truffle Pasta", price: "₹1,980", img: pasta, desc: "Hand-rolled tagliolini, black truffle, aged parmesan." },
    { name: "Hazelnut Mocha", price: "₹638", img: mocha, desc: "House praline, single-origin espresso, steamed cream." },
];
const features = [
    { icon: Coffee, title: "Artisan Crafted", desc: "Single-origin beans, hand-poured by trained baristas." },
    { icon: Leaf, title: "Fresh Ingredients", desc: "Sourced daily from local farms and trusted growers." },
    { icon: Sparkles, title: "Elegant Ambience", desc: "Cinematic interiors designed for moments worth keeping." },
    { icon: Clock, title: "Fast Service", desc: "Effortless from the door to the first sip." },
];
const testimonials = [
    { name: "Eleanor V.", role: "Food Critic", quote: "Trio Delight reframes what a café can be — every detail is composed.", rating: 5 },
    { name: "Marcus T.", role: "Architect", quote: "The most beautiful interior I've worked in this year. The coffee matches.", rating: 5 },
    { name: "Sofia R.", role: "Photographer", quote: "Cinematic light, impeccable plating. I keep coming back.", rating: 5 },
];
const gallery = [g1, g2, g3, g4, g5, g6];
function HomePage() {
    return (_jsxs(_Fragment, { children: [_jsx(Hero, {}), _jsx(Specials, {}), _jsx(Why, {}), _jsx(Experience, {}), _jsx(Testimonials, {}), _jsx(Insta, {})] }));
}
function Hero() {
    return (_jsxs("section", { className: "relative h-screen w-full overflow-hidden", children: [_jsx("img", { src: hero, alt: "Trio Delight interior", className: "absolute inset-0 h-full w-full object-cover", width: 1920, height: 1080 }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" }), _jsx("div", { className: "absolute inset-0 grain" }), _jsxs("div", { className: "relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-6", children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: 0.2 }, className: "text-xs uppercase tracking-[0.5em] text-primary", children: "\u00B7 Est. 2018 \u00B7 Soho, London" }), _jsxs(motion.h1, { initial: { opacity: 0, y: 40, filter: "blur(10px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 1.2, delay: 0.4 }, className: "mt-6 font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] max-w-5xl", children: ["Where Coffee", _jsx("br", {}), _jsx("em", { className: "text-gradient-gold not-italic", children: "Meets" }), " Experience"] }), _jsx(motion.p, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, delay: 0.9 }, className: "mt-8 max-w-xl text-base md:text-lg text-muted-foreground", children: "Crafted beverages, artisan food, and an unforgettable ambience \u2014 composed for those who linger." }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: 1.1 }, className: "mt-10 flex flex-wrap gap-4", children: [_jsxs(Link, { to: "/menu", className: "group inline-flex items-center gap-3 bg-primary px-8 py-4 text-xs uppercase tracking-[0.3em] text-primary-foreground hover:bg-primary/90 transition-all shadow-glow", children: ["Explore Menu ", _jsx(ChevronRight, { size: 14, className: "group-hover:translate-x-1 transition-transform" })] }), _jsx(Link, { to: "/reserve", className: "inline-flex items-center gap-3 border border-primary/50 text-primary px-8 py-4 text-xs uppercase tracking-[0.3em] hover:bg-primary hover:text-primary-foreground transition-all", children: "Reserve a Table" })] })] }), _jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 1.6, duration: 1 }, className: "absolute bottom-10 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-muted-foreground", children: "Scroll" })] }));
}
function SectionLabel({ kicker, title, sub }) {
    return (_jsxs(Reveal, { className: "text-center max-w-3xl mx-auto", children: [_jsxs("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: ["\u00B7 ", kicker, " \u00B7"] }), _jsx("h2", { className: "mt-5 font-display text-5xl md:text-6xl", children: title }), sub && _jsx("p", { className: "mt-5 text-muted-foreground", children: sub })] }));
}
function Specials() {
    return (_jsx("section", { className: "py-32 px-6", children: _jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsx(SectionLabel, { kicker: "Featured", title: "Signature Selections", sub: "Three pieces from our most coveted creations \u2014 each a study in craft and patience." }), _jsx("div", { className: "mt-20 grid gap-8 md:grid-cols-3", children: specials.map((s, i) => (_jsx(Reveal, { delay: i * 0.12, children: _jsxs("article", { className: "group relative overflow-hidden bg-card border border-border/50 hover:border-primary/40 transition-all duration-700", children: [_jsx("div", { className: "aspect-[4/5] overflow-hidden", children: _jsx("img", { src: s.img, alt: s.name, loading: "lazy", width: 1024, height: 1024, className: "h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" }) }), _jsxs("div", { className: "p-7", children: [_jsxs("div", { className: "flex items-baseline justify-between", children: [_jsx("h3", { className: "font-display text-2xl", children: s.name }), _jsx("span", { className: "text-primary font-medium", children: s.price })] }), _jsx("p", { className: "mt-3 text-sm text-muted-foreground leading-relaxed", children: s.desc })] })] }) }, s.name))) })] }) }));
}
function Why() {
    return (_jsx("section", { className: "py-32 px-6 bg-gradient-luxe relative overflow-hidden", children: _jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsx(SectionLabel, { kicker: "Why Trio Delight", title: "A Different Standard" }), _jsx("div", { className: "mt-20 grid gap-px bg-border/40 md:grid-cols-2 lg:grid-cols-4", children: features.map((f, i) => (_jsx(Reveal, { delay: i * 0.08, children: _jsxs("div", { className: "bg-background p-10 h-full group hover:bg-card transition-colors duration-500", children: [_jsx(f.icon, { className: "text-primary", size: 32, strokeWidth: 1.2 }), _jsx("h3", { className: "mt-8 font-display text-2xl", children: f.title }), _jsx("p", { className: "mt-3 text-sm text-muted-foreground leading-relaxed", children: f.desc })] }) }, f.title))) })] }) }));
}
function Experience() {
    return (_jsx("section", { className: "py-32 px-6", children: _jsxs("div", { className: "mx-auto max-w-7xl grid gap-16 lg:grid-cols-2 items-center", children: [_jsx(Reveal, { children: _jsxs("div", { className: "relative aspect-[4/5] overflow-hidden", children: [_jsx("img", { src: experience, alt: "Barista", loading: "lazy", width: 1280, height: 1280, className: "h-full w-full object-cover" }), _jsx("div", { className: "absolute inset-0 ring-1 ring-inset ring-primary/10" })] }) }), _jsxs(Reveal, { delay: 0.2, children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Our Story \u00B7" }), _jsxs("h2", { className: "mt-5 font-display text-5xl md:text-6xl leading-[1.02]", children: ["A pause, ", _jsx("em", { className: "text-gradient-gold not-italic", children: "composed" }), "."] }), _jsx("p", { className: "mt-7 text-muted-foreground leading-relaxed", children: "Trio Delight began with a simple question \u2014 what if a caf\u00E9 was treated like a theatre? Every gesture choreographed, every aroma cued, every plate a small overture. Seven years later, the question still guides us." }), _jsx("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: "We work with growers we know by name, designers we trust by instinct, and a team that treats hospitality as a discipline. The result is a space that feels less like a stop and more like a destination." }), _jsxs(Link, { to: "/about", className: "mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary border-b border-primary pb-2 hover:gap-5 transition-all", children: ["Read More ", _jsx(ChevronRight, { size: 14 })] })] })] }) }));
}
function Testimonials() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
        return () => clearInterval(id);
    }, []);
    return (_jsx("section", { className: "py-32 px-6 bg-gradient-luxe", children: _jsxs("div", { className: "mx-auto max-w-4xl text-center", children: [_jsx(SectionLabel, { kicker: "Voices", title: "In Their Words" }), _jsx("div", { className: "relative mt-16 h-64", children: testimonials.map((t, idx) => (_jsxs(motion.div, { initial: false, animate: { opacity: i === idx ? 1 : 0, y: i === idx ? 0 : 20 }, transition: { duration: 0.8 }, className: "absolute inset-0 glass p-12", style: { pointerEvents: i === idx ? "auto" : "none" }, children: [_jsx("div", { className: "flex justify-center gap-1 text-primary", children: Array.from({ length: t.rating }).map((_, k) => _jsx(Star, { size: 14, fill: "currentColor" }, k)) }), _jsxs("p", { className: "mt-6 font-display text-2xl md:text-3xl italic leading-relaxed", children: ["\"", t.quote, "\""] }), _jsxs("div", { className: "mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground", children: [t.name, " \u00B7 ", t.role] })] }, t.name))) }), _jsx("div", { className: "mt-8 flex justify-center gap-3", children: testimonials.map((_, idx) => (_jsx("button", { onClick: () => setI(idx), className: `h-1 transition-all duration-500 ${i === idx ? "w-12 bg-primary" : "w-6 bg-border"}`, "aria-label": `Testimonial ${idx + 1}` }, idx))) })] }) }));
}
function Insta() {
    return (_jsx("section", { className: "py-32 px-6", children: _jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsx(SectionLabel, { kicker: "@triodelight.cafe", title: "Moments, Captured" }), _jsx("div", { className: "mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3", children: gallery.map((src, i) => (_jsx(Reveal, { delay: i * 0.05, children: _jsxs("div", { className: "group relative aspect-square overflow-hidden", children: [_jsx("img", { src: src, alt: "", loading: "lazy", width: 600, height: 600, className: "h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-125" }), _jsx("div", { className: "absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-500" })] }) }, i))) })] }) }));
}
