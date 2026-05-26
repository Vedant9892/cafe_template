import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import interior from "@/assets/interior.jpg";
import experience from "@/assets/experience.jpg";
import g2 from "@/assets/g2.jpg";
import { Reveal } from "@/components/site/Reveal";
export const Route = createFileRoute("/about")({
    head: () => ({
        meta: [
            { title: "About — Trio Delight" },
            { name: "description", content: "The story, vision, and philosophy behind Trio Delight — a luxury café composed like theatre." },
        ],
    }),
    component: AboutPage,
});
const stats = [
    { n: 50000, suffix: "+", label: "Customers Served" },
    { n: 100, suffix: "+", label: "Signature Dishes" },
    { n: 4.9, suffix: "", label: "Average Rating", decimals: 1 },
    { n: 7, suffix: "", label: "Years of Craft" },
];
const timeline = [
    { year: "2018", title: "The First Cup", desc: "Trio Delight opens its doors on Velvet Lane with twelve seats and one espresso machine." },
    { year: "2020", title: "The Roastery", desc: "We begin roasting our own beans, sourced from three farms in Ethiopia and Colombia." },
    { year: "2022", title: "The Kitchen", desc: "Chef Aria joins. The menu expands into pasta, pizza, and a brunch programme." },
    { year: "2024", title: "Recognition", desc: "Awarded Best Independent Café — London Hospitality Awards." },
    { year: "2026", title: "The Next Chapter", desc: "Plans laid for a second location, designed in collaboration with Studio Veil." },
];
function Counter({ to, suffix = "", decimals = 0 }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!inView)
            return;
        const start = performance.now();
        const dur = 1800;
        let raf = 0;
        const tick = (t) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(to * eased);
            if (p < 1)
                raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, to]);
    return _jsxs("span", { ref: ref, children: [val.toFixed(decimals), suffix] });
}
function AboutPage() {
    return (_jsxs("div", { className: "pt-40 pb-12", children: [_jsx("section", { className: "px-6", children: _jsxs("div", { className: "mx-auto max-w-5xl text-center", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Our Story \u00B7" }), _jsxs("h1", { className: "mt-6 font-display text-6xl md:text-8xl leading-[0.98]", children: ["A caf\u00E9, ", _jsx("em", { className: "text-gradient-gold not-italic", children: "composed" }), _jsx("br", {}), "like theatre."] }), _jsx("p", { className: "mt-8 max-w-2xl mx-auto text-muted-foreground leading-relaxed", children: "Every gesture choreographed. Every aroma cued. Every plate a small overture. Trio Delight is a discipline of hospitality \u2014 and a love letter to the slow hour." })] }) }), _jsxs("section", { className: "mt-24 relative h-[70vh] overflow-hidden", children: [_jsx(motion.img, { src: interior, alt: "Trio Delight interior", width: 1280, height: 1280, initial: { scale: 1.15 }, whileInView: { scale: 1 }, viewport: { once: true }, transition: { duration: 2 }, className: "h-full w-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" })] }), _jsx("section", { className: "px-6 py-32", children: _jsxs("div", { className: "mx-auto max-w-6xl grid gap-16 lg:grid-cols-2 items-start", children: [_jsxs(Reveal, { children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Vision \u00B7" }), _jsx("h2", { className: "mt-5 font-display text-4xl md:text-5xl", children: "From a single espresso machine." })] }), _jsxs(Reveal, { delay: 0.15, children: [_jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Founder Elena Marchetti opened Trio Delight in 2018 with twelve seats, one machine, and a conviction: that a caf\u00E9 could be a destination rather than a stop. She came from a family of restaurateurs in Milan, trained in Melbourne, and built Trio Delight around the moments she missed most \u2014 the unhurried second cup, the barista who remembers your order, the room that makes you stay." }), _jsx("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: "Today, that ethos shapes every detail: the brass we polish nightly, the linens we change between guests, the silence we leave between courses." })] })] }) }), _jsx("section", { className: "px-6 py-24 bg-gradient-luxe", children: _jsx("div", { className: "mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-12", children: stats.map((s) => (_jsxs(Reveal, { className: "text-center", children: [_jsx("div", { className: "font-display text-5xl md:text-6xl text-gradient-gold", children: _jsx(Counter, { to: s.n, suffix: s.suffix, decimals: s.decimals ?? 0 }) }), _jsx("div", { className: "mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground", children: s.label })] }, s.label))) }) }), _jsx("section", { className: "px-6 py-32", children: _jsxs("div", { className: "mx-auto max-w-5xl", children: [_jsxs(Reveal, { className: "text-center", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Timeline \u00B7" }), _jsx("h2", { className: "mt-5 font-display text-5xl md:text-6xl", children: "Our chapters" })] }), _jsxs("div", { className: "mt-20 relative", children: [_jsx("div", { className: "absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" }), _jsx("div", { className: "space-y-16", children: timeline.map((t, i) => (_jsx(Reveal, { delay: i * 0.08, children: _jsxs("div", { className: `relative grid md:grid-cols-2 gap-8 items-center ${i % 2 ? "md:[direction:rtl]" : ""}`, children: [_jsx("div", { className: "absolute left-4 md:left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-primary shadow-glow" }), _jsx("div", { className: `pl-12 md:pl-0 ${i % 2 ? "md:pr-12 md:text-right" : "md:pr-12 md:text-right"} [direction:ltr]`, children: _jsx("div", { className: "font-display text-5xl text-gradient-gold", children: t.year }) }), _jsxs("div", { className: "pl-12 md:pl-12 [direction:ltr]", children: [_jsx("h3", { className: "font-display text-2xl", children: t.title }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground leading-relaxed", children: t.desc })] })] }) }, t.year))) })] })] }) }), _jsx("section", { className: "px-6 py-24", children: _jsxs("div", { className: "mx-auto max-w-7xl grid md:grid-cols-2 gap-6", children: [_jsx(Reveal, { children: _jsx("div", { className: "aspect-[4/5] overflow-hidden", children: _jsx("img", { src: experience, alt: "Barista", loading: "lazy", className: "h-full w-full object-cover", width: 1280, height: 1280 }) }) }), _jsx(Reveal, { delay: 0.15, children: _jsx("div", { className: "aspect-[4/5] overflow-hidden", children: _jsx("img", { src: g2, alt: "Beans", loading: "lazy", className: "h-full w-full object-cover", width: 1024, height: 1280 }) }) })] }) })] }));
}
