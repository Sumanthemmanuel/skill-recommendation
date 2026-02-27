import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-surface-dark py-12 px-6 border-t border-teal-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                {/* Logo and copyright */}
                <div className="flex flex-col items-center md:items-start">
                    <Link to="/" className="flex items-center gap-3 mb-2">
                        <img
                            src="/logo.png"
                            alt="Sattva Logo"
                            className="w-10 h-10 rounded-full object-cover shadow-md"
                        />
                        <div className="flex flex-col">
                            <span className="font-display italic text-2xl font-bold text-primary">
                                Sattva
                            </span>
                            <span className="text-xs text-primary/70 font-medium">
                                We care your Cure
                            </span>
                        </div>
                    </Link>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        © {new Date().getFullYear()} Sattva. Caring for Indian Students' Minds.
                    </p>
                </div>

                {/* Social links */}
                <div className="flex space-x-6">
                    <a
                        href="https://www.facebook.com/share/1E1bBBJmSM/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary dark:text-gray-500 dark:hover:text-primary transition-colors transform hover:-translate-y-1 duration-200"
                        aria-label="Facebook"
                    >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                fillRule="evenodd"
                                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </a>
                    <a
                        href="https://www.instagram.com/sattvaedu.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary dark:text-gray-500 dark:hover:text-primary transition-colors transform hover:-translate-y-1 duration-200"
                        aria-label="Instagram"
                    >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                fillRule="evenodd"
                                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.409-.06 3.809-.06zm0 1.998c-2.41 0-2.709.01-3.665.054-.954.043-1.464.2-1.81.334a2.91 2.91 0 00-1.08.704 2.91 2.91 0 00-.705 1.08c-.134.346-.29.856-.334 1.81-.044.956-.054 1.255-.054 3.665v.063c0 2.41.01 2.709.054 3.665.043.954.2 1.464.334 1.81.18.468.419.857.818 1.256.398.399.788.638 1.256.819.346.134.856.29 1.81.334.956.044 1.255.054 3.665.054h.063c2.41 0 2.709-.01 3.665-.054.954-.043 1.464-.2 1.81-.334.468-.18.857-.42 1.256-.819.399-.399.638-.788.819-1.256.134-.346.29-.856.334-1.81.044-.956.054-1.255.054-3.665v-.063c0-2.41-.01-2.709-.054-3.665-.043-.954-.2-1.464-.334-1.81a2.91 2.91 0 00-.705-1.08 2.91 2.91 0 00-1.08-.704c-.346-.134-.856-.29-1.81-.334-.956-.044-1.255-.054-3.665-.054zm0 3.692a4.308 4.308 0 110 8.616 4.308 4.308 0 010-8.616zm0 2a2.308 2.308 0 100 4.616 2.308 2.308 0 000-4.616zm6.386-3.829a1.333 1.333 0 11-2.667 0 1.333 1.333 0 012.667 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary dark:text-gray-500 dark:hover:text-primary transition-colors transform hover:-translate-y-1 duration-200"
                        aria-label="Twitter"
                    >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary dark:text-gray-500 dark:hover:text-primary transition-colors transform hover:-translate-y-1 duration-200"
                        aria-label="LinkedIn"
                    >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                    </a>
                    <a
                        href="https://whatsapp.com/channel/0029Vb6iV2THwXb3m57l0R1H"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-green-500 dark:text-gray-500 dark:hover:text-green-500 transition-colors transform hover:-translate-y-1 duration-200"
                        aria-label="WhatsApp Channel"
                    >
                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                    </a>
                </div>

                {/* Legal links */}
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
                    <Link to="/privacy" className="hover:text-primary transition-colors">
                        Privacy
                    </Link>
                    <Link to="/terms" className="hover:text-primary transition-colors">
                        Terms
                    </Link>
                    <Link to="/verify" className="hover:text-primary transition-colors flex items-center gap-1">
                        <span className="material-icons text-xs">verified</span>
                        Verify Documents
                    </Link>
                    <Link to="/contact" className="hover:text-primary transition-colors">
                        Support
                    </Link>
                    <span className="hidden md:inline text-gray-300 dark:text-gray-600">|</span>
                    <Link to="/team-login" className="hover:text-primary transition-colors">
                        Team Portal
                    </Link>
                    <Link to="/team-admin" className="hover:text-amber-500 transition-colors flex items-center gap-1">
                        <span className="material-icons text-xs">admin_panel_settings</span>
                        Admin
                    </Link>
                </div>
            </div>
        </footer>
    );
}
