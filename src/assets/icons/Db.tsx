import * as React from "react";

const DbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <rect width="24" height="24" fill="#0061FE" />
        <g transform="translate(3.5, 3.5) scale(0.7)">
            <path
                fill="#fff"
                d="M6 5l6 4-6 4-6-4 6-4zm12 0l6 4-6 4-6-4 6-4zm-6 4l6 4-6 4-6-4 6-4zm-6 4.5l6 4 6-4-6-4-6 4zm-6 4l6 4-6 4-6-4 6-4z"
            />
        </g>
    </svg>
);

export default DbIcon;
