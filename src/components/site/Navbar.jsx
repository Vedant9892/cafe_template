import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/about", label: "About" },
    { to: "/gallery", label: "Gallery" },
    { to: "/reserve", label: "Reserve" },
    { to: "/contact", label: "Contact" },
];
export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { location } = useRouterState();
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => { setOpen(false); }, [location.pathname]);
    return (_jsxs("header", { className: `fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass-strong py-3" : "bg-transparent py-6"}`, children: [_jsxs("div", { className: "mx-auto max-w-7xl px-6 flex items-center justify-between", children: [_jsx(Link, { to: "/", className: "font-display text-2xl tracking-[0.3em] text-cream", children: "Trio Delight" }), _jsx("nav", { className: "hidden md:flex items-center gap-10", children: links.map((l) => (_jsx(Link, { to: l.to, className: "text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary transition-colors duration-300", activeProps: { className: "text-primary" }, activeOptions: { exact: l.to === "/" }, children: l.label }, l.to))) }), _jsx(Link, { to: "/reserve", className: "hidden md:inline-flex items-center px-5 py-2.5 text-xs uppercase tracking-[0.25em] border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500", children: "Book Table" }), _jsx("button", { "aria-label": "Menu", onClick: () => setOpen((v) => !v), className: "md:hidden text-cream", children: open ? _jsx(X, {}) : _jsx(Menu, {}) })] }), open && (_jsx("div", { className: "md:hidden glass-strong border-t border-border/40 mt-3", children: _jsx("nav", { className: "flex flex-col px-6 py-6 gap-5", children: links.map((l) => (_jsx(Link, { to: l.to, className: "text-sm uppercase tracking-[0.25em] text-muted-foreground hover:text-primary", children: l.label }, l.to))) }) }))] }));
}
