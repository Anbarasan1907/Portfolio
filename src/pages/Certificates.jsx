import React from 'react';

function Certificates() {
    const certs = [
        { title: 'Java', issuer: 'IIT Bombay', color: 'text-red-600', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
        { title: 'Python', issuer: 'IIT Bombay', color: 'text-blue-600', icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
        { title: 'RDBMS', issuer: 'IIT Bombay', color: 'text-indigo-600', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4' },
        { title: 'C', issuer: 'IIT Bombay', color: 'text-orange-600', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
        { title: 'C++', issuer: 'IIT Bombay', color: 'text-sky-600', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
        { title: 'Web Development', issuer: 'IIT Bombay', color: 'text-teal-600', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9' },
        { title: 'AWS - Cloud', issuer: 'AWS', color: 'text-amber-600', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' }
    ];

    return (
        <section id="certificates" className="py-20 md:py-24 max-w-6xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12 md:mb-20 space-y-3 md:space-y-4">
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Certifications</h2>
                <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-lg font-medium">Highlighting professional achievements from global leaders in technology.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                {certs.map((cert, idx) => (
                    <div key={idx} className="relative group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm">
                        <div className="h-full bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl flex flex-col items-center text-center transform group-hover:-translate-y-2 transition-all duration-300">

                            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2 leading-snug">{cert.title}</h3>

                            <div className={`text-lg font-black tracking-widest uppercase transition-colors duration-300 mb-6 ${cert.color}`}>
                                {cert.issuer}
                            </div>

                            <div className="mt-auto w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-slate-100 group-hover:text-slate-600 transition-colors">
                                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={cert.icon} />
                                </svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Certificates;
