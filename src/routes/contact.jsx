import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { LocationMap } from "@/components/site/LocationMap";
export const Route = createFileRoute("/contact")({
    head: () => ({
        meta: [
            { title: "Contact — Trio Delight" },
            { name: "description", content: "Visit, call, or write to us. Trio Delight Cafe · 2449+5P New Panvel East, Panvel, Navi Mumbai, Maharashtra 410206." },
        ],
    }),
    component: ContactPage,
});
function ContactPage() {
    const [sent, setSent] = useState(false);
    function submit(e) { e.preventDefault(); setSent(true); }
    return (_jsxs("div", { className: "pt-40 pb-24 px-6", children: [_jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Contact \u00B7" }), _jsx("h1", { className: "mt-5 font-display text-6xl md:text-7xl", children: "Say Hello" }), _jsx("p", { className: "mt-6 text-muted-foreground", children: "We reply within a day \u2014 usually sooner." })] }), _jsx("div", { className: "mt-20 grid lg:grid-cols-3 gap-6", children: [
                            { icon: MapPin, title: "Visit", lines: ["Trio Delight Cafe", "2449+5P New Panvel East, Panvel, Navi Mumbai, Maharashtra 410206", "Located in: Tulsi Height Building"] },
                            { icon: Phone, title: "Call", lines: ["999999999", "Mon — Sun · 9 to 22"] },
                            { icon: Mail, title: "Write", lines: ["hello@triodelight.cafe", "press@triodelight.cafe"] },
                        ].map((c, i) => (_jsx(Reveal, { delay: i * 0.08, children: _jsxs("div", { className: "glass p-8 h-full", children: [_jsx(c.icon, { className: "text-primary", size: 22, strokeWidth: 1.4 }), _jsx("h3", { className: "mt-5 font-display text-2xl", children: c.title }), _jsx("div", { className: "mt-3 space-y-1 text-sm text-muted-foreground", children: c.lines.map(l => _jsx("div", { children: l }, l)) })] }) }, c.title))) }), _jsxs("div", { className: "mt-12 grid lg:grid-cols-5 gap-6", children: [_jsx(Reveal, { className: "lg:col-span-3", children: _jsxs("form", { onSubmit: submit, className: "glass-strong p-10 grid gap-5", children: [_jsx("h2", { className: "font-display text-3xl", children: "Send a message" }), _jsx("input", { required: true, placeholder: "Name", className: "input" }), _jsx("input", { required: true, type: "email", placeholder: "Email", className: "input" }), _jsx("input", { placeholder: "Subject", className: "input" }), _jsx("textarea", { required: true, placeholder: "Your message", rows: 5, className: "input resize-none" }), _jsx("button", { className: "bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.3em] hover:bg-primary/90 transition-all shadow-glow w-fit", children: "Send Message" })] }) }), _jsx(Reveal, { delay: 0.15, className: "lg:col-span-2", children: _jsxs("div", { className: "glass p-8 h-full flex flex-col gap-8", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-3 text-primary", children: [_jsx(Clock, { size: 18, strokeWidth: 1.4 }), _jsx("span", { className: "text-xs uppercase tracking-[0.3em]", children: "Hours" })] }), _jsx("ul", { className: "mt-5 space-y-3 text-sm", children: [
                                                        ["Mon — Thu", "07:00 — 23:00"],
                                                        ["Fri — Sat", "07:00 — 01:00"],
                                                        ["Sunday", "08:00 — 22:00"],
                                                    ].map(([d, h]) => (_jsxs("li", { className: "flex justify-between border-b border-border/40 pb-3", children: [_jsx("span", { className: "text-muted-foreground", children: d }), _jsx("span", { className: "text-cream", children: h })] }, d))) })] }), _jsxs("div", { children: [_jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-primary", children: "Follow" }), _jsx("div", { className: "mt-4 flex gap-3", children: [Instagram, Facebook, Twitter].map((Ic, i) => (_jsx("a", { href: "#", className: "h-11 w-11 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors", children: _jsx(Ic, { size: 16 }) }, i))) })] }), _jsxs("div", { className: "mt-auto", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-primary mb-3", children: "Find Us" }), _jsxs("div", { className: "relative aspect-[4/3] overflow-hidden border border-border/60", children: [_jsx(LocationMap, {}), _jsx("div", { className: "pointer-events-none absolute inset-0 bg-primary/5 mix-blend-overlay" })] })] })] }) })] })] }), _jsx(AnimatePresence, { children: sent && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "fixed inset-0 z-[60] bg-background/80 backdrop-blur-md flex items-center justify-center p-6", onClick: () => setSent(false), children: _jsxs(motion.div, { initial: { scale: 0.9, y: 30 }, animate: { scale: 1, y: 0 }, exit: { scale: 0.9 }, className: "glass-strong p-12 max-w-md text-center", onClick: (e) => e.stopPropagation(), children: [_jsx("div", { className: "mx-auto h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow", children: _jsx(Check, { size: 28 }) }), _jsx("h3", { className: "mt-6 font-display text-3xl", children: "Message Sent" }), _jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "We'll be in touch shortly." }), _jsx("button", { onClick: () => setSent(false), className: "mt-8 text-xs uppercase tracking-[0.3em] text-primary border-b border-primary pb-1", children: "Close" })] }) })) }), _jsx("style", { children: `
        .input {
          width: 100%;
          background: oklch(0.20 0.014 50 / 0.6);
          border: 1px solid var(--color-border);
          padding: 0.875rem 1rem;
          color: var(--color-foreground);
          font-size: 0.875rem;
          transition: all 0.3s;
          outline: none;
        }
        .input:focus { border-color: var(--color-primary); background: oklch(0.22 0.018 50 / 0.8); }
      ` })] }));
}
