import * as React from "react";

const InIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <rect width="24" height="24" fill="#0077B5" />
        <path
            fill="#fff"
            d="M5 3.5c0 1.381-1.11 2.5-2.5 2.5S0 4.881 0 3.5 1.11 1 2.5 1s2.5 1.12 2.5 2.5zm.02 4.5h-5v16h5v-16zm7.98 0c-2.49 0-4.5 1.511-4.5 4.5v11.5h5v-7c0-2.5 1-3.5 2.5-3.5s2.5 1 2.5 3.5v7h5v-12c0-4.5-2.5-7-10.5-7z"
            transform="translate(4, 2) scale(0.85)"
        />
    </svg>
);

export default InIcon;
