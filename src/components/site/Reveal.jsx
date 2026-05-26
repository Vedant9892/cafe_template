import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "framer-motion";
const variants = {
    hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.2, 0.7, 0.2, 1] } },
};
export function Reveal({ children, delay = 0, className }) {
    return (_jsx(motion.div, { className: className, variants: variants, initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-80px" }, transition: { delay }, children: children }));
}
