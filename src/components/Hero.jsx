import React from 'react';

const Hero = () => {
    return (
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
            <div className="container mx-auto px-6 py-20 md:py-32">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        Transform Your Business with Expert Consulting
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-blue-100">
                        We help organizations unlock their potential and achieve sustainable growth through strategic insights and proven methodologies.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300">
                            Get Started
                        </button>
                        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;