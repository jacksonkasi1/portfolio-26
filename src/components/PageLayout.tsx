import React from 'react';


interface PageLayoutProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
    as?: React.ElementType | any; // Allow motion components
}

export const PageLayout: React.FC<PageLayoutProps> = ({
    children,
    className = '',
    as: Component = 'div',
    ...props
}) => {
    // Grid Definition:
    // [full-start] gutter [main-start] content [main-end] gutter [full-end]
    // gutter = minmax(20px, 1fr)
    // content = minmax(0, 740px)

    return (
        <Component
            className={`
                grid 
                grid-cols-[[full-start]_minmax(20px,1fr)_[main-start]_minmax(0,740px)_[main-end]_minmax(20px,1fr)_[full-end]]
                [&>*]:col-[main]
                ${className}
            `}
            {...props}
        >
            {children}
        </Component>
    );
};

// Helper for full-width sections if needed
export const FullWidthSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <div className={`col-[full] ${className}`}>
        {children}
    </div>
);
