import React from 'react';

const Card = ({
    title,
    content,
    image,
    footer,
    variant = 'default',
    className = ''
}) => {
    const variantClasses = {
        default: 'bg-white border border-gray-200 shadow-md',
        elevated: 'bg-white shadow-lg shadow-gray-200/50',
        outlined: 'bg-white border-2 border-blue-200',
        dark: 'bg-gray-800 border border-gray-700 text-white'
    };

    return (
        <div className={`rounded-lg overflow-hidden ${variantClasses[variant]} ${className}`}>
            {image && (
                <div className="w-full h-48 overflow-hidden">
                    <img
                        src={image}
                        alt={title || 'Card image'}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                </div>
            )}

            <div className="p-6">
                {title && (
                    <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                        {title}
                    </h3>
                )}

                {content && (
                    <div className="text-gray-600 dark:text-gray-300 mb-4">
                        {content}
                    </div>
                )}
            </div>

            {footer && (
                <div className="px-6 pb-6">
                    {footer}
                </div>
            )}
        </div>
    );
};

export default Card;
