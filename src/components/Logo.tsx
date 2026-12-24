/** Same mark as the Instagram profile picture. */
export default function Logo({ size = 52 }: { size?: number }) {
    return (
        <svg className="logo-icon" width={size} height={size} viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="96" height="96" rx="16" fill="#0f172a" />
            <circle cx="48" cy="19" r="5.5" fill="#d4af37" />
            <path d="M48 27L64 52H32Z" fill="#d4af37" />
            <text x="48" y="81" textAnchor="middle" textLength="68" lengthAdjust="spacingAndGlyphs" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="34" fill="#ffffff">PLA</text>
        </svg>
    );
}
