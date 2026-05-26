import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Calendar, Clock, Users, Sparkles } from "lucide-react";
import interior from "@/assets/interior.jpg";
export const Route = createFileRoute("/reserve")({
    head: () => ({
        meta: [
            { title: "Reserve a Table — Trio Delight" },
            { name: "description", content: "Reserve your table at Trio Delight. A composed evening, a quiet corner, an occasion well kept." },
        ],
    }),
    component: ReservePage,
});
function ReservePage() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: "", phone: "", guests: "", date: "", time: "", occasion: "",
    });
    function onSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
    }
    return (_jsxs("div", { className: "pt-32 pb-24 px-6 min-h-screen", children: [_jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-start", children: [_jsxs("div", { className: "relative h-[60vh] lg:h-[85vh] overflow-hidden lg:sticky lg:top-32", children: [_jsx("img", { src: interior, alt: "Interior", className: "h-full w-full object-cover", width: 1280, height: 1280 }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" }), _jsxs("div", { className: "absolute bottom-10 left-10 right-10", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Reserve \u00B7" }), _jsx("h2", { className: "mt-4 font-display text-4xl md:text-5xl", children: "An evening, kept for you." })] })] }), _jsxs("div", { className: "glass-strong p-10 md:p-14 relative", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.4em] text-primary", children: "\u00B7 Book a Table \u00B7" }), _jsx("h1", { className: "mt-4 font-display text-4xl md:text-5xl", children: "Reserve" }), _jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "We confirm by phone within the hour." }), _jsxs("form", { onSubmit: onSubmit, className: "mt-10 grid gap-6", children: [_jsx(Field, { label: "Full name", children: _jsx("input", { required: true, value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }), className: "input", placeholder: "Your full name" }) }), _jsx(Field, { label: "Phone", children: _jsx("input", { required: true, type: "tel", value: form.phone, onChange: (e) => setForm({ ...form, phone: e.target.value }), className: "input", placeholder: "Mobile number" }) }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsx(Field, { label: "Guests", icon: _jsx(Users, { size: 14 }), children: _jsxs("select", { className: "input", value: form.guests, onChange: (e) => setForm({ ...form, guests: e.target.value }), children: [_jsx("option", { value: "", disabled: true, children: "Select guests" }), [1, 2, 3, 4, 5, 6, 7, 8].map(n => _jsxs("option", { value: n, children: [n, " ", n === 1 ? "guest" : "guests"] }, n))] }) }), _jsx(Field, { label: "Date", icon: _jsx(Calendar, { size: 14 }), children: _jsx("input", { required: true, type: "date", value: form.date, onChange: (e) => setForm({ ...form, date: e.target.value }), className: "input" }) })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsx(Field, { label: "Time", icon: _jsx(Clock, { size: 14 }), children: _jsxs("select", { className: "input", value: form.time, onChange: (e) => setForm({ ...form, time: e.target.value }), children: [_jsx("option", { value: "", disabled: true, children: "Select time" }), ["12:00", "13:00", "18:00", "19:00", "20:00", "21:00", "22:00"].map(t => _jsx("option", { children: t }, t))] }) }), _jsx(Field, { label: "Occasion", icon: _jsx(Sparkles, { size: 14 }), children: _jsxs("select", { className: "input", value: form.occasion, onChange: (e) => setForm({ ...form, occasion: e.target.value }), children: [_jsx("option", { value: "", disabled: true, children: "Select occasion" }), ["Casual", "Date Night", "Birthday", "Anniversary", "Business", "Celebration"].map(o => _jsx("option", { children: o }, o))] }) })] }), _jsx("button", { type: "submit", className: "mt-4 group bg-primary text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.3em] hover:bg-primary/90 transition-all shadow-glow", children: "Confirm Reservation" })] })] })] }), _jsx(AnimatePresence, { children: submitted && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "fixed inset-0 z-[60] bg-background/80 backdrop-blur-md flex items-center justify-center p-6", onClick: () => setSubmitted(false), children: _jsxs(motion.div, { initial: { scale: 0.9, y: 30 }, animate: { scale: 1, y: 0 }, exit: { scale: 0.9, y: 30 }, transition: { type: "spring", damping: 22 }, className: "glass-strong p-12 max-w-md text-center", onClick: (e) => e.stopPropagation(), children: [_jsx(motion.div, { initial: { scale: 0 }, animate: { scale: 1 }, transition: { delay: 0.15, type: "spring" }, className: "mx-auto h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow", children: _jsx(Check, { size: 28 }) }), _jsx("h3", { className: "mt-6 font-display text-3xl", children: "Reservation Received" }), _jsxs("p", { className: "mt-4 text-sm text-muted-foreground", children: ["Thank you, ", form.name || "guest", ". A member of our team will call within the hour to confirm your table for ", form.guests, " on ", form.date || "your selected date", " at ", form.time, "."] }), _jsx("button", { onClick: () => setSubmitted(false), className: "mt-8 text-xs uppercase tracking-[0.3em] text-primary border-b border-primary pb-1", children: "Close" })] }) })) }), _jsx("style", { children: `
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
        .input::-webkit-calendar-picker-indicator { filter: invert(0.7); cursor: pointer; }
      ` })] }));
}
function Field({ label, icon, children }) {
    return (_jsxs("label", { className: "block", children: [_jsxs("span", { className: "flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2", children: [icon, " ", label] }), children] }));
}
