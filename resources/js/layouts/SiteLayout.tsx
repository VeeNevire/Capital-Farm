import { Link } from '@inertiajs/react';
import { type ReactNode, useEffect, useState } from 'react';
import Ikon from '@/components/Ikon';

const navigasi = [
    { href: '/#tentang', label: 'Tentang' },
    { href: '/#sektor', label: 'Sektor' },
    { href: '/#cara-kerja', label: 'Cara Kerja' },
    { href: '/#faq', label: 'FAQ' },
];

const tautanFooter =
    'text-sm text-stone-500 transition-colors hover:text-forest-600 dark:text-stone-400 dark:hover:text-forest-400';

function gantiTema() {
    const gelap = document.documentElement.classList.toggle('dark');
    localStorage.setItem('cf-theme', gelap ? 'dark' : 'light');
}

export default function SiteLayout({ children }: { children: ReactNode }) {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const perbarui = () => setScrollY(window.scrollY);
        perbarui();
        window.addEventListener('scroll', perbarui, { passive: true });
        return () => window.removeEventListener('scroll', perbarui);
    }, []);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                    scrollY > 50
                        ? 'bg-white/80 shadow-sm backdrop-blur-lg dark:bg-stone-950/80 dark:shadow-stone-900/50'
                        : 'bg-transparent'
                }`}
            >
                <div className="container flex h-16 items-center justify-between lg:h-20">
                    <Link href="/" className="text-xl font-bold tracking-tight text-forest-700 dark:text-forest-400">
                        CapitalFarm
                    </Link>
                    <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex dark:text-stone-400">
                        {navigasi.map(({ href, label }) => (
                            <a
                                key={href}
                                href={href}
                                className="transition-colors hover:text-forest-600 dark:hover:text-forest-400"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={gantiTema}
                            aria-label="Ganti tema terang atau gelap"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/50 hover:text-stone-700 dark:text-stone-400 dark:hover:bg-stone-800/50 dark:hover:text-stone-200"
                        >
                            <Ikon nama="matahari" className="hidden h-5 w-5 dark:block" />
                            <Ikon nama="bulan" className="block h-5 w-5 dark:hidden" />
                        </button>
                        <Link
                            href="/kalkulator/lele"
                            className="hidden items-center gap-2 rounded-xl bg-forest-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-forest-600/20 transition-colors hover:bg-forest-700 sm:inline-flex"
                        >
                            Mulai Hitung
                            <Ikon nama="panah" className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </header>

            <main>{children}</main>

            <footer className="border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
                <div className="container py-12 lg:py-16">
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="lg:col-span-2">
                            <Link
                                href="/"
                                className="text-xl font-bold tracking-tight text-forest-700 dark:text-forest-400"
                            >
                                CapitalFarm
                            </Link>
                            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-500 dark:text-stone-400">
                                Membantu petani dan peternak di Indonesia merencanakan usaha dengan kalkulasi modal dan
                                keuntungan yang gratis dan mudah dipakai.
                            </p>
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-stone-900 dark:text-white">Navigasi</h2>
                            <ul className="mt-4 space-y-3">
                                {navigasi.map(({ href, label }) => (
                                    <li key={href}>
                                        <a href={href} className={tautanFooter}>
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold text-stone-900 dark:text-white">Kalkulator</h2>
                            <ul className="mt-4 space-y-3">
                                <li>
                                    <Link href="/kalkulator/lele" className={tautanFooter}>
                                        Budidaya Lele
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-200 pt-8 text-xs text-stone-500 sm:flex-row dark:border-stone-800 dark:text-stone-400">
                        <p>&copy; {new Date().getFullYear()} CapitalFarm. Semua hak dilindungi.</p>
                        <p>
                            Dibuat dengan <span className="text-forest-500">&hearts;</span> untuk petani & peternak
                            Indonesia
                        </p>
                    </div>
                </div>
            </footer>

            <button
                type="button"
                aria-label="Kembali ke atas"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`fixed right-6 bottom-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600 text-white shadow-lg shadow-forest-600/25 transition-all duration-300 hover:bg-forest-700 ${
                    scrollY > 400 ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
            >
                <Ikon nama="atas" />
            </button>
        </>
    );
}
