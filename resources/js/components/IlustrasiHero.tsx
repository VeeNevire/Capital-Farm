export default function IlustrasiHero() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
        >
            <circle
                cx="200"
                cy="200"
                r="180"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-forest-200 dark:text-forest-800"
                strokeDasharray="4 4"
            />
            <circle
                cx="200"
                cy="200"
                r="140"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-forest-200 dark:text-forest-800"
                strokeDasharray="4 4"
            />
            <circle
                cx="200"
                cy="200"
                r="100"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-forest-200 dark:text-forest-800"
                strokeDasharray="4 4"
            />
            {/* Fish (Perikanan) */}
            <g transform="translate(200,85)">
                <ellipse cx="0" cy="0" rx="28" ry="12" className="fill-blue-500 dark:fill-blue-400" opacity="0.9" />
                <polygon points="-28,-8 -42,0 -28,8" className="fill-blue-600 dark:fill-blue-500" />
                <circle cx="12" cy="-3" r="3" className="fill-white dark:fill-stone-900" />
                <circle cx="12" cy="-3" r="1.5" className="fill-stone-900 dark:fill-white" />
            </g>
            {/* Leaf (Perkebunan) */}
            <g transform="translate(315,200)">
                <path
                    d="M0 22 Q-14 0 0 -22 Q14 0 0 22Z"
                    className="fill-forest-500 dark:fill-forest-400"
                    opacity="0.9"
                />
                <line
                    x1="0"
                    y1="22"
                    x2="0"
                    y2="34"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="text-forest-700 dark:text-forest-500"
                />
                <path
                    d="M0 -2 Q10 -14 3 -20"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                    className="text-white/50 dark:text-stone-900/50"
                />
                <path
                    d="M0 4 Q-10 -6 -3 -14"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                    className="text-white/50 dark:text-stone-900/50"
                />
            </g>
            {/* Cow face (Peternakan) */}
            <g transform="translate(200,315)">
                <ellipse cx="0" cy="0" rx="26" ry="20" className="fill-amber-600 dark:fill-amber-500" opacity="0.9" />
                <ellipse cx="0" cy="0" rx="22" ry="16" className="fill-amber-100 dark:fill-amber-900" />
                <ellipse cx="-9" cy="-7" rx="5" ry="6" className="fill-amber-600 dark:fill-amber-500" />
                <ellipse cx="9" cy="-7" rx="5" ry="6" className="fill-amber-600 dark:fill-amber-500" />
                <circle cx="-9" cy="-7" r="2.5" className="fill-white dark:fill-stone-900" />
                <circle cx="9" cy="-7" r="2.5" className="fill-white dark:fill-stone-900" />
                <circle cx="-9" cy="-7" r="1.2" className="fill-stone-900 dark:fill-white" />
                <circle cx="9" cy="-7" r="1.2" className="fill-stone-900 dark:fill-white" />
                <ellipse cx="0" cy="3" rx="4.5" ry="2.5" className="fill-amber-600 dark:fill-amber-500" />
                <path
                    d="M-12 -20 Q-9 -27 -4 -24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    className="text-amber-700 dark:text-amber-400"
                />
                <path
                    d="M12 -20 Q9 -27 4 -24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    className="text-amber-700 dark:text-amber-400"
                />
            </g>
            {/* Calculator center */}
            <g transform="translate(200,200)">
                <circle
                    cx="0"
                    cy="0"
                    r="34"
                    className="fill-white/90 dark:fill-stone-900/90 stroke-forest-300 dark:stroke-forest-700"
                    strokeWidth="1.5"
                />
                <path
                    d="M-14 10 L-6 0 L2 8 L14 -8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-forest-600 dark:text-forest-400"
                />
                <polygon points="14,-8 9,-12 10,-4" className="fill-forest-600 dark:fill-forest-400" />
            </g>
            {/* Small decorative circles */}
            <circle cx="120" cy="130" r="3.5" className="fill-forest-400 dark:fill-forest-600" opacity="0.5" />
            <circle cx="280" cy="140" r="2.5" className="fill-amber-400 dark:fill-amber-600" opacity="0.5" />
            <circle cx="115" cy="270" r="2.5" className="fill-forest-400 dark:fill-forest-600" opacity="0.5" />
            <circle cx="290" cy="260" r="3" className="fill-amber-400 dark:fill-amber-600" opacity="0.5" />
        </svg>
    );
}
