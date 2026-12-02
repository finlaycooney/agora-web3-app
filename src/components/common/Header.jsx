// src/components/common/Header.jsx

import React from 'react';
import Link from 'next/link';
import { track as trackEvent, currentPath } from '@/lib/analytics';

const Header = ({ isVisible }) => {

    return (
        <header className={`fixed top-0.5 left-0 right-0 z-50 transition-opacity duration-300 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="px-6 py-1 flex justify-between items-center">

                <div>
                    <img src="/agora4logo.webp" alt="Agora4" width={330} height={250} className="h-20 w-auto" />
                </div>


                {/* Navigation */}
                <nav className="flex space-x-12">
                    {/* Home Link */}
                    <Link href="/" className="nav-link text-white hover:text-[#99ffff] transition duration-500">[ HOME ]</Link>

                    {/* "For Employers" Link */}
                    <Link
                        href="/"
                        onClick={(e) => e.preventDefault()}
                        aria-disabled="true"
                        className="relative group overflow-hidden flex items-center justify-center cursor-not-allowed"
                        style={{ opacity: 1 }}
                    >
                        <span className="nav-link text-white transition-transform duration-300 group-hover:-translate-y-[150%]">
                            [&nbsp;<span>ACCESS_TALENT</span>&nbsp;]
                        </span>
                        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 translate-y-full group-hover:translate-y-0 pointer-events-none">
                            <span className="nav-link text-gray-400 whitespace-nowrap">
                                [&nbsp;<span>COMING_SOON</span>&nbsp;]
                            </span>
                        </div>
                    </Link>


                    {/* "For Candidates" Link (NOW UPDATED) */}
                    <div className="button-tooltip-wrapper">
                        <Link

                            href="/jobs"
                            prefetch={true}
                            onClick={() => trackEvent('cta_clicked', { cta_id: 'view_jobs', location: 'nav', source_page: currentPath() })}
                            aria-disabled="false"
                            className="nav-link text-white hover:text-[#99ffff] transition duration-500"
                            style={{ opacity: 1, cursor: 'pointer' }}
                        >
                            [&nbsp;<span>VIEW_JOBS</span>&nbsp;]
                        </Link>

                    </div>

                    <div className="button-tooltip-wrapper">
                        <a
                            href="https://medium.com/@agora4xyz"
                            target="_blank"
                            onClick={() => trackEvent('outbound_contact_clicked', { channel: 'medium', source_page: currentPath() })}
                            rel="noopener noreffer"
                            className="nav-link text-white hover:text-[#99ffff] transition duration-500"
                            style={{ opacity: 1, cursor: 'pointer' }}
                        >
                            [&nbsp;<span>BLOG</span>&nbsp;]
                        </a>
                    </div>
                </nav>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button type="button" aria-label="Open menu" className="text-white focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;