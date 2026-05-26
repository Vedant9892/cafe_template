import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import interior from "@/assets/interior.jpg";
import experience from "@/assets/experience.jpg";
import coldbrew from "@/assets/coldbrew.jpg";
import pasta from "@/assets/pasta.jpg";
import mocha from "@/assets/mocha.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import { Reveal } from "@/components/site/Reveal";
export const Route = createFileRoute("/gallery")({
    head: () => ({
        meta: [
            { title: "Gallery — Trio Delight" },
            { name: "description", content: "Cinematic visuals of interiors, coffee, and food at Trio Delight Café." },
        ],
    }),
    component: GalleryPage,
});
const images = [hero, g1, coldbrew, interior, g2, mocha, g3, pasta, g4, experience, g5, g6];
function GalleryPage() {
    const [active, setActive] = useState(null);
    return (_jsxs("div", { className: "pt-40 pb-24 px-6", children: [_jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Gallery \u00B7" }), _jsx("h1", { className: "mt-5 font-display text-6xl md:text-7xl", children: "Moments, Composed" }), _jsx("p", { className: "mt-6 text-muted-foreground", children: "A cinematic look inside Trio Delight." })] }), _jsx("div", { className: "mt-20 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]", children: images.map((src, i) => (_jsx(Reveal, { delay: (i % 6) * 0.05, children: _jsxs("button", { onClick: () => setActive(src), className: "group relative block w-full mb-4 overflow-hidden bg-card", children: [_jsx("img", { src: src, alt: "", loading: "lazy", className: "w-full h-auto object-cover transition-transform duration-[1.5s] group-hover:scale-110" }), _jsx("div", { className: "absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-500" })] }) }, i))) })] }), _jsx(AnimatePresence, { children: active && (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6", onClick: () => setActive(null), children: [_jsx("button", { className: "absolute top-6 right-6 text-cream hover:text-primary", onClick: () => setActive(null), children: _jsx(X, { size: 28 }) }), _jsx(motion.img, { src: active, alt: "", initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.95, opacity: 0 }, transition: { duration: 0.4 }, className: "max-h-[90vh] max-w-[90vw] object-contain shadow-luxe" })] })) })] }));
}
