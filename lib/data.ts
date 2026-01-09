import { Monitor, Battery, Fan } from "lucide-react";

export const NAV_LINKS = [
    { name: "Overview", href: "#overview" },
    { name: "Performance", href: "#performance" },
    { name: "Thermals", href: "#thermals" },
    { name: "Ports", href: "#ports" },
    { name: "Battery", href: "#battery" },
    { name: "Software", href: "#software" },
    { name: "FAQ", href: "#faq" },
];

export const HERO_CONTENT = {
    headline: "Dell G15 5530. Built to game. Ready for work.",
    subtext: "The 15-inch gaming laptop that finds the perfect balance between performance and portability.",
};

export const FEATURES = [
    {
        title: "Alienware-inspired thermals",
        description: "Optimal cooling based on Alienware's thermal design philosophy.",
        icon: Fan,
    },
    {
        title: "Ports for serious setups",
        description: "HDMI 2.1, USB-C with DisplayPort, RJ-45, and more.",
        icon: Monitor,
    },
    {
        title: "Battery options up to 86Wh",
        description: "Stay unplugged longer with high-capacity battery options.",
        icon: Battery,
    },
];

export const PERFORMANCE_STEPS = [
    {
        id: "cpu",
        title: "High-performance Intel HX-class configurations",
        description: "Power through gaming and creation with the latest generation processors.",
    },
    {
        id: "gpu",
        title: "Dedicated NVIDIA GeForce RTX options",
        description: "Immersive graphics and AI-accelerated performance for modern gaming.",
    },
    {
        id: "mode",
        title: "Game Shift technology",
        description: "Maximize fan speed and performance at the touch of a button. (Available on select configurations)",
    },
];

export const PORTS = [
    {
        id: "hdmi",
        name: "HDMI 2.1",
        description: "Connect to external monitors and TVs for 4K gaming at high refresh rates.",
        position: { top: "45%", left: "10%" }, // Approximate positions for diagram
    },
    {
        id: "usb-a-1",
        name: "USB 3.2 Gen 1 Type-A",
        description: "High-speed data transfer and peripheral connection.",
        position: { top: "45%", left: "25%" },
    },
    {
        id: "usb-a-2",
        name: "USB 3.2 Gen 1 Type-A",
        description: "Additional port for mouse, keyboard, or headset.",
        position: { top: "45%", left: "40%" },
    },
    {
        id: "rj45",
        name: "RJ-45 Ethernet",
        description: "Stable wired internet connection for lag-free online gaming.",
        position: { top: "45%", left: "55%" },
    },
    {
        id: "audio",
        name: "Universal Audio Jack",
        description: "Combo jack for headphones and microphones.",
        position: { top: "45%", left: "70%" },
    },
    {
        id: "usb-c",
        name: "USB-C 3.2 Gen 2 with DisplayPort",
        description: "Versatile connectivity for data and video output.",
        position: { top: "45%", left: "85%" },
    },
];

export const BATTERY_OPTIONS = [
    {
        wh: "56Wh",
        cells: "3-cell",
        type: "Lithium-ion",
        feature: "ExpressCharge Boost",
    },
    {
        wh: "86Wh",
        cells: "6-cell",
        type: "Lithium-ion",
        feature: "ExpressCharge Boost",
    },
];

export const FAQS = [
    {
        question: "Is the USB-C port DisplayPort-capable?",
        answer: "Yes, the USB 3.2 Gen 2 Type-C port supports DisplayPort functionality.",
    },
    {
        question: "Does it have HDMI 2.1?",
        answer: "Yes, the Dell G15 5530 is equipped with an HDMI 2.1 port.",
    },
    {
        question: "Is there a media card reader?",
        answer: "No, a media card reader is not supported on this model.",
    },
    {
        question: "What battery sizes are available?",
        answer: "You can choose between a 3-cell 56Wh or a 6-cell 86Wh battery, depending on the configuration.",
    },
    {
        question: "What is Game Shift?",
        answer: "Game Shift is a performance mode that increases fan speed for optimal thermal performance. Availability and activation method (e.g., F9 key) vary by configuration and installed software.",
    },
];

export const REVIEWS = [
    {
        text: "A solid choice for gamers who want performance without the extreme price tag.",
        author: "Tech Reviewer",
        rating: 4.5,
    },
    {
        text: "The thermal management is surprisingly good for a laptop in this class.",
        author: "Gaming Enthusiast",
        rating: 4,
    },
    {
        text: "Great port selection, especially having HDMI 2.1 and Ethernet.",
        author: "Verified User",
        rating: 5,
    },
];
