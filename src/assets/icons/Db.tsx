import * as React from "react";

const DbIcon: React.FC<React.SVGProps<SVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="90"
        height="90"
        fill="none"
        viewBox="0 0 90 90"
    >
        <path fill="#0061FE" d="M5 5h80v80H5z"></path>
        <path
            fill="#F6F3F0"
            d="m45.033 30.767-13.35 8.522 13.35 8.521-13.35 8.522-13.351-8.593 13.35-8.521-13.35-8.45 13.35-8.522zM31.61 59.03l13.35-8.521 13.351 8.521-13.35 8.522zm13.422-11.29 13.35-8.522-13.35-8.45 13.28-8.522 13.35 8.521-13.35 8.522 13.35 8.521-13.35 8.522z"
        ></path>
    </svg>
);

export default DbIcon;
