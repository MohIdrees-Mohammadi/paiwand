import React from 'react'

const HeroBanner = ({ heading, paragraph, button, link }) => {
    return (
        <section className="relative bg-gradient-to-r from-blue-900  to-black text-white shadow min-h-[55vh]">
            <img src="/mentor.jpg" alt="Hero" className="absolute inset-0 w-full h-full object-cover opacity-30" />
            <div className="relative flex flex-col items-center justify-center min-h-[55vh]  text-center space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold">{heading}</h1>
                <p className="text-lg md:text-xl max-w-2xl mx-auto">
                    {paragraph}
                </p>
                {
                    button && (
                        <a href={link ? link : "#"} className="inline-block mt-4 px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-blue-600 hover:text-white transition duration-300 ease-in">
                            {button}
                        </a>
                    )
                }
            </div>
        </section>
    )
}

export default HeroBanner