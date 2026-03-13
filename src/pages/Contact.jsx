import React, { useState, useContext } from 'react';
import RevealOnScroll from '../components/RevealOnScroll';
import { ThemeContext } from '../App';

function Contact() {
    const { dark } = useContext(ThemeContext);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleSubmit = async () => {
        const { name, email, message } = formData;
        if (!name.trim() || !email.trim() || !message.trim()) {
            setErrorMsg('Please fill in all fields.');
            setStatus('error');
            return;
        }
        setStatus('loading');
        setErrorMsg('');
        try {
            const res = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Something went wrong.');
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            if (err.message.includes('DOCTYPE') || err.message.includes('fetch') || err.message.includes('Failed')) {
                setErrorMsg('Cannot reach server. Make sure the backend is running on port 5000.');
            } else {
                setErrorMsg(err.message);
            }
            setStatus('error');
        }
    };

    const card = dark ? 'bg-gray-900 border-gray-700' : 'bg-white border-slate-200';
    const formBox = dark ? 'bg-gray-800 border-gray-700' : 'bg-slate-50 border-slate-200';
    const label = dark ? 'text-slate-300' : 'text-slate-700';
    const input = dark
        ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-900'
        : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-100';
    const heading = dark ? 'text-white' : 'text-slate-900';
    const subtext = dark ? 'text-slate-400' : 'text-slate-600';
    const linkClass = dark ? 'text-slate-300 hover:text-blue-400' : 'text-slate-700 hover:text-blue-600';
    const iconBox = dark ? 'bg-gray-700 border-gray-600 group-hover:border-blue-500 group-hover:bg-gray-600' : 'bg-slate-50 border-slate-200 group-hover:border-blue-200 group-hover:bg-blue-50';

    return (
        <section id="contact" className="py-16 md:py-24 max-w-5xl mx-auto px-4">
            <RevealOnScroll>
                <div className={`rounded-3xl md:rounded-[2rem] p-6 sm:p-8 md:p-16 border shadow-sm relative overflow-hidden ${card}`}>
                    <div className="relative z-10 grid md:grid-cols-2 gap-10 md:gap-16">

                        {/* Contact Info */}
                        <div className="hidden md:block space-y-6 md:space-y-8">
                            <div>
                                <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3 md:mb-4 ${heading}`}>Get in Touch</h2>
                                <p className={`text-base md:text-lg leading-relaxed font-medium ${subtext}`}>
                                    I'm actively looking for new opportunities. Whether you have a question or just want to say hi, feel free to drop a message!
                                </p>
                            </div>
                            <div className="space-y-4 sm:space-y-6">
                                <a href="mailto:anbarasanm1907@gmail.com" className={`flex items-center gap-4 transition-colors group ${linkClass}`}>
                                    <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center border transition-colors ${iconBox}`}>
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </div>
                                    <span className="font-semibold text-sm sm:text-base md:text-lg break-all">anbarasanm1907@gmail.com</span>
                                </a>
                                <a href="https://www.linkedin.com/in/anbarasan19/" target="_blank" rel="noreferrer" className={`flex items-center gap-4 transition-colors group ${linkClass}`}>
                                    <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center border transition-colors ${iconBox}`}>
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                                    </div>
                                    <span className="font-semibold text-sm sm:text-base md:text-lg">LinkedIn Profile</span>
                                </a>
                                <a href="https://github.com/Anbarasan1907/" target="_blank" rel="noreferrer" className={`flex items-center gap-4 transition-colors group ${linkClass}`}>
                                    <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center border transition-colors ${iconBox}`}>
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                    </div>
                                    <span className="font-semibold text-sm sm:text-base md:text-lg">GitHub Profile</span>
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className={`p-6 sm:p-8 rounded-[1.5rem] border ${formBox}`}>
                            <h2 className={`text-2xl font-extrabold tracking-tight mb-6 md:hidden ${heading}`}>Get in Touch</h2>

                            {status === 'success' ? (
                                <div className="flex flex-col items-center justify-center h-full py-10 text-center space-y-3">
                                    <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                                        <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <p className={`font-bold text-lg ${heading}`}>Message Sent!</p>
                                    <p className={`text-sm ${subtext}`}>Thanks for reaching out. I'll get back to you soon.</p>
                                    <button onClick={() => setStatus('idle')} className="mt-2 text-sm text-blue-500 hover:underline font-semibold">
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className={`block text-xs sm:text-sm font-semibold mb-1.5 ${label}`}>Name</label>
                                        <input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="Aakash Varma" className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border focus:ring-2 outline-none transition-all shadow-sm text-sm sm:text-base ${input}`} required />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className={`block text-xs sm:text-sm font-semibold mb-1.5 ${label}`}>Email</label>
                                        <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="aakashvarma@example.com" className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border focus:ring-2 outline-none transition-all shadow-sm text-sm sm:text-base ${input}`} required />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className={`block text-xs sm:text-sm font-semibold mb-1.5 ${label}`}>Message</label>
                                        <textarea id="message" rows="4" value={formData.message} onChange={handleChange} placeholder="How can I help you?" className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border focus:ring-2 outline-none transition-all resize-none shadow-sm text-sm sm:text-base ${input}`} required />
                                    </div>
                                    {status === 'error' && (
                                        <p className="text-red-400 text-sm font-medium">{errorMsg}</p>
                                    )}
                                    <button type="button" onClick={handleSubmit} disabled={status === 'loading'} className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 sm:py-3.5 px-6 rounded-lg sm:rounded-xl transition-all shadow-sm text-sm sm:text-base">
                                        {status === 'loading' ? 'Sending...' : 'Send Message'}
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
}

export default Contact;
