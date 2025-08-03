import React from 'react';

const ProgressBar = ({
    value = 0,
    max = 100,
    size = 'md',
    color = 'blue',
    showLabel = true,
    label,
    className = ''
}) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const sizeClasses = {
        sm: 'h-2',
        md: 'h-3',
        lg: 'h-4'
    };

    const colorClasses = {
        blue: 'bg-blue-600',
        green: 'bg-green-600',
        red: 'bg-red-600',
        yellow: 'bg-yellow-600',
        purple: 'bg-purple-600',
        gray: 'bg-gray-600'
    };

    return (
        <div className={`w-full ${className}`}>
            {(showLabel || label) && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">
                        {label || `${Math.round(percentage)}%`}
                    </span>
                    {label && showLabel && (
                        <span className="text-sm text-gray-500">
                            {Math.round(percentage)}%
                        </span>
                    )}
                </div>
            )}

            <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
                <div
                    className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full transition-all duration-300 ease-out`}
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                    aria-valuenow={value}
                    aria-valuemin="0"
                    aria-valuemax={max}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
