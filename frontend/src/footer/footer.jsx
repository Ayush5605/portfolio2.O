
import axios from "axios";
import { PaperPlane } from "../components/paperplane.jsx";

const EMAIL = "ayushauti5605@gmail.com";

// Backend API URL
const API_URL = `${import.meta.env.VITE_API_URL}/send`;

const navLinks = [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const iconProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: "size-5",
};

const arrowIcon = (
    <svg {...iconProps} className="size-4">
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
    </svg>
);

const socials = [
    {
        label: "LinkedIn",
        handle: "in/ayushauti5605",
        href: "https://www.linkedin.com/in/ayushauti5605/",
        icon: (
            <svg {...iconProps}>
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
    },
    {
        label: "GitHub",
        handle: "@Ayush5605",
        href: "https://github.com/Ayush5605",
        icon: (
            <svg {...iconProps}>
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
        ),
    },
    {
        label: "Email",
        handle: EMAIL,
        href: `mailto:${EMAIL}`,
        icon: (
            <svg {...iconProps}>
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        ),
    },
];

const labelClass =
    "text-xs font-semibold uppercase tracking-[0.22em]";

// Send contact form data to Spring Boot backend
const handleSubmit = async (data) => {
    try {
        const response = await axios.post(API_URL, {
            recipient: data.email,
            subject: `Portfolio Contact: ${data.name}`,
            msgBody: `Name: ${data.name}
Email: ${data.email}

Message:
${data.message}`,
        });

        console.log("Email sent successfully:", response.data);

        return response.data;
    } catch (error) {
        console.error(
            "Email sending failed:",
            error.response?.data || error.message
        );

        throw error;
    }
};

export default function Footer() {
    return (
        <section id="contact">
        <footer
            id="contact"
            className="overflow-hidden border-t border-[#16130f]/15 bg-[#f7f6f2] text-[#16130f]"
        >
            <div className="mx-auto max-w-7xl px-6 pt-10 sm:px-10">

                {/* Top strip */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className={`${labelClass} flex items-center gap-3 text-[#5f5b56]`}>
                        <span className="size-2 shrink-0 rounded-full bg-[#ff4527]" />
                        <span>
                            Computer Engineering <span className="px-1">·</span>
                            <span className="text-[#16130f]"> Pune · India</span>
                        </span>
                    </p>

                    <a
                        href={`mailto:${EMAIL}`}
                        className="group inline-flex items-center gap-4 rounded-full border border-[#16130f]/40 py-1.5 pr-1.5 pl-6 text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[#ff4527]"
                    >
                        Get in touch
                        <span className="grid size-9 place-items-center rounded-full bg-[#ff4527] text-[#faf9f6] transition-transform duration-300 group-hover:rotate-45">
                            {arrowIcon}
                        </span>
                    </a>
                </div>

                {/* Main area */}
                <div className="grid gap-16 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-20">

                    {/* Left section */}
                    <div className="min-w-0">
                        <p className={`${labelClass} text-[#5f5b56]`}>
                            Open to internships <span className="text-[#ff4527]">/</span> freelance{" "}
                            <span className="text-[#ff4527]">/</span> collabs
                        </p>

                        <h2 className="mt-5 font-['Archivo_Black','Arial_Black',sans-serif] text-5xl leading-[0.95] uppercase sm:text-7xl">
                            <span
                                className="text-transparent"
                                style={{ WebkitTextStroke: "2px #ff4527" }}
                            >
                                Let&rsquo;s
                            </span>{" "}
                            <span className="text-[#ff4527]">build</span>
                            <br />
                            together.
                        </h2>

                        <span className="mt-8 block h-0.5 w-12 bg-[#ff4527]" />

                        <p className="mt-6 max-w-sm text-base leading-relaxed text-[#5f5b56]">
                            Building scalable apps and intelligent systems. Have an idea, a role or a question?
                            Write me a letter and send it flying.
                        </p>

                        <div className="mt-14 grid gap-12 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-16">

                            {/* Navigation */}
                            <nav aria-label="Footer">
                                <p className={`${labelClass} text-[#5f5b56]`}>
                                    Explore
                                </p>

                                <ul className="mt-6 space-y-3">
                                    {navLinks.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="text-lg font-semibold uppercase tracking-[0.06em] transition-colors hover:text-[#ff4527]"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            {/* Social links */}
                            <div className="min-w-0">
                                <p className={`${labelClass} text-[#5f5b56]`}>
                                    Connect
                                </p>

                                <ul className="mt-6 border-t border-[#16130f]/15">
                                    {socials.map((social) => (
                                        <li
                                            key={social.label}
                                            className="border-b border-[#16130f]/15"
                                        >
                                            <a
                                                href={social.href}
                                                target={
                                                    social.href.startsWith("mailto:")
                                                        ? undefined
                                                        : "_blank"
                                                }
                                                rel="noopener noreferrer"
                                                aria-label={social.label}
                                                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-3.5"
                                            >
                                                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#16130f]/30 transition-colors group-hover:border-[#ff4527] group-hover:bg-[#ff4527] group-hover:text-[#faf9f6]">
                                                    {social.icon}
                                                </span>

                                                <span className="min-w-0">
                                                    <span className="block font-semibold">
                                                        {social.label}
                                                    </span>

                                                    <span className="block truncate text-sm text-[#5f5b56]">
                                                        {social.handle}
                                                    </span>
                                                </span>

                                                <span className="shrink-0 text-[#5f5b56] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff4527]">
                                                    {arrowIcon}
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right section: PaperPlane contact form */}
                    <div className="min-w-0">
                        <p className={`${labelClass} mb-6 text-[#5f5b56]`}>
                            A note to Ayush <span className="text-[#ff4527]">/</span> fold &amp; send
                        </p>

                        <PaperPlane
                            to="Ayush"
                            accent="#ff4527"
                            watermark={false}
                            sentTitle="Your letter is in the air"
                            onSubmit={handleSubmit}
                        />
                    </div>
                </div>

                {/* Bottom strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#16130f]/15 py-6">
                    <p className={`${labelClass} text-[#5f5b56]`}>
                        © {new Date().getFullYear()} Ayush Auti{" "}
                        <span className="text-[#ff4527]">/</span> Keep building
                    </p>

                    <a
                        href="#top"
                        className={`${labelClass} transition-colors hover:text-[#ff4527]`}
                    >
                        Back to top ↑
                    </a>
                </div>
            </div>

            {/* Oversized name */}
            <p
                aria-hidden
                className="-mb-[0.14em] text-center font-['Archivo_Black','Arial_Black',sans-serif] text-[12.6vw] leading-[0.8] whitespace-nowrap uppercase select-none"
            >
                <span className="text-[#ff4527]">Ayush</span> Auti
            </p>
        </footer>
        </section>
    );
}
