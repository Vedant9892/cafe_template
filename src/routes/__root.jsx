import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
function NotFoundComponent() {
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: _jsxs("div", { className: "max-w-md text-center", children: [_jsx("h1", { className: "font-display text-8xl text-gradient-gold", children: "404" }), _jsx("p", { className: "mt-4 text-sm uppercase tracking-[0.3em] text-muted-foreground", children: "Lost in the aroma" }), _jsx(Link, { to: "/", className: "mt-8 inline-block text-xs uppercase tracking-[0.3em] text-primary border-b border-primary pb-1", children: "Return Home" })] }) }));
}
function ErrorComponent({ error, reset }) {
    console.error(error);
    const router = useRouter();
    return (_jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: _jsxs("div", { className: "max-w-md text-center", children: [_jsx("h1", { className: "font-display text-3xl", children: "Something brewed wrong" }), _jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Please try again." }), _jsx("button", { onClick: () => { router.invalidate(); reset(); }, className: "mt-6 px-6 py-3 text-xs uppercase tracking-[0.3em] border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors", children: "Try again" })] }) }));
}
export const Route = createRootRouteWithContext()({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { title: "Trio Delight — Luxury Café & Roastery" },
            { name: "description", content: "Where coffee meets experience. Artisan beverages, premium food, and cinematic ambience in the heart of Soho." },
        ],
        links: [
            { rel: "stylesheet", href: appCss },
            { rel: "preconnect", href: "https://fonts.googleapis.com" },
            { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
            { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" },
        ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
});
function RootShell({ children }) {
    return (_jsxs("html", { lang: "en", className: "dark", children: [_jsx("head", { children: _jsx(HeadContent, {}) }), _jsxs("body", { children: [children, _jsx(Scripts, {})] })] }));
}
function RootComponent() {
    const { queryClient } = Route.useRouteContext();
    return (_jsx(QueryClientProvider, { client: queryClient, children: _jsxs("div", { className: "min-h-screen flex flex-col bg-background text-foreground", children: [_jsx(Navbar, {}), _jsx("main", { className: "flex-1", children: _jsx(Outlet, {}) }), _jsx(Footer, {})] }) }));
}
