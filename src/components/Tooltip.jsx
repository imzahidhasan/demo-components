import React, { useState } from 'react';

const Tooltip = ({
    children,
    content,
    position = 'top',
    trigger = 'hover',
    className = ''
}) => {
    const [isVisible, setIsVisible] = useState(false);

    const positionClasses = {
        top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 transform -translate-y-1/2 ml-2'
    };

    const arrowClasses = {
        top: 'top-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent border-t-gray-900',
        bottom: 'bottom-full left-1/2 transform -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent border-b-gray-900',
        left: 'left-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent border-l-gray-900',
        right: 'right-full top-1/2 transform -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent border-r-gray-900'
    };

    const handleMouseEnter = () => {
        if (trigger === 'hover') setIsVisible(true);
    };

    const handleMouseLeave = () => {
        if (trigger === 'hover') setIsVisible(false);
    };

    const handleClick = () => {
        if (trigger === 'click') setIsVisible(!isVisible);
    };

    return (
        <div
            className={`relative inline-block ${className}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
        >
            {children}

            {isVisible && (
                <div className={`absolute z-50 ${positionClasses[position]}`}>
                    <div className="bg-gray-900 text-white text-sm rounded px-3 py-2 max-w-xs shadow-lg">
                        {content}
                        <div
                            className={`absolute w-0 h-0 border-4 ${arrowClasses[position]}`}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tooltip;
