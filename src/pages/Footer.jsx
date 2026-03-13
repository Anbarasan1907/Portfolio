import React from 'react';

function Footer() {
    return (
        <footer className="bg-slate-900 pt-12 md:pt-16 pb-6 md:pb-8 border-t border-slate-800 w-full text-slate-400 relative overflow-hidden">

      
            <div className="absolute top-0 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-blue-500/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center relative z-10 space-y-6 md:space-y-8">

                <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
                    <a href="https://github.com/Anbarasan1907/" target="_blank" rel="noreferrer" className="p-3 sm:p-4 bg-slate-800/50 hover:bg-blue-600 rounded-xl sm:rounded-2xl border border-slate-700/50 hover:border-blue-500 text-slate-300 hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]" aria-label="GitHub">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    </a>
                    <a href="linkedin.com/in/anbarasan19/?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="p-3 sm:p-4 bg-slate-800/50 hover:bg-blue-600 rounded-xl sm:rounded-2xl border border-slate-700/50 hover:border-blue-500 text-slate-300 hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]" aria-label="LinkedIn">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                    </a>
                    <a href="mailto:anbarasanm1907@gmail.com" className="p-3 sm:p-4 bg-slate-800/50 hover:bg-blue-600 rounded-xl sm:rounded-2xl border border-slate-700/50 hover:border-blue-500 text-slate-300 hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]" aria-label="Email">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </a>
                </div>

                
                <div className="pt-6 md:pt-8 border-t border-slate-800/50 w-full sm:w-auto px-4">
                    <p className="font-medium sm:font-semibold text-slate-400 sm:text-slate-300 tracking-wide text-xs sm:text-sm md:text-base leading-relaxed">
                        &copy; {new Date().getFullYear()} Anbarasan M. All rights reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
}

export default Footer;
