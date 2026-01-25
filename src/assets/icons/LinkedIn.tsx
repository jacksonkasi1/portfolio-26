import * as React from "react";

const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns='http://www.w3.org/2000/svg'
        width='24'
        height='24'
        fill='none'
        viewBox='0 0 24 24'
        {...props}
    >
        <rect width="24" height="24" fill="#fff" />
        <g clipPath='url(#a)'>
            <path
                fill='#0A66C2'
                d='M20.45 20.45h-3.557v-5.57c0-1.328-.024-3.037-1.85-3.037-1.851 0-2.135 1.447-2.135 2.94v5.666H9.352V8.997h3.414v1.565h.048a3.74 3.74 0 0 1 3.368-1.85c3.604 0 4.269 2.37 4.269 5.455zM5.34 7.432a2.064 2.064 0 1 1-.001-4.128 2.064 2.064 0 0 1 0 4.127M7.118 20.45h-3.56V8.997h3.56zM22.222.002H1.771A1.75 1.75 0 0 0 0 1.732v20.536A1.753 1.753 0 0 0 1.771 24h20.451A1.756 1.756 0 0 0 24 22.268V1.73A1.755 1.755 0 0 0 22.222 0'
            ></path>
        </g>
        <defs>
            <clipPath id='a'>
                <path fill='#fff' d='M0 0h24v24H0z'></path>
            </clipPath>
        </defs>
    </svg>
);

export default LinkedInIcon;
