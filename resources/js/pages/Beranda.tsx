import { Link } from '@inertiajs/react';
import { type ComponentProps, type ReactNode, useState } from 'react';
import Ikon from '@/components/Ikon';
import IlustrasiHero from '@/components/IlustrasiHero';
import SiteLayout from '@/layouts/SiteLayout';

const angkaHero = [
    { nilai: '100%', label: 'Gratis' },
    { nilai: '3', label: 'Langkah Mudah' },
    { nilai: '0', label: 'Data Disimpan' },
];

const keunggulan: { ikon: ComponentProps<typeof Ikon>['nama']; judul: string; isi: string }[] = [
    {
        ikon: 'centang',
        judul: 'Gratis Selamanya',
        isi: 'Tidak ada biaya tersembunyi. Semua fitur kalkulasi bisa kamu gunakan gratis, kapan saja, tanpa perlu daftar.',
    },
    {
        ikon: 'grafik',
        judul: 'Pakai Harga Daerahmu',
        isi: 'Harga bibit, pakan, dan jual kamu isi sendiri, jadi hasilnya mengikuti kondisi pasar di tempatmu.',
    },
    {
        ikon: 'ponsel',
        judul: 'Mudah Dipakai',
        isi: 'Cukup isi beberapa data sederhana, lalu lihat hasilnya. Dirancang khusus agar ramah untuk pengguna awam.',
    },
];

const sektor = [
    {
        nama: 'Perikanan',
        emoji: '🐟',
        isi: 'Budidaya ikan lele? Hitung modal bibit, pakan, kolam, dan estimasi panen dengan mudah.',
        href: '/kalkulator/lele',
        latar: 'from-blue-100 to-cyan-100 dark:from-blue-900/50 dark:to-cyan-900/50',
        garis: 'from-blue-400 to-cyan-400 dark:from-blue-600 dark:to-cyan-600',
    },
    {
        nama: 'Perkebunan',
        emoji: '🌱',
        isi: 'Hitung modal lahan, bibit, pupuk, perawatan, dan estimasi hasil panen untuk kebun kamu.',
        latar: 'from-forest-100 to-emerald-100 dark:from-forest-900/50 dark:to-emerald-900/50',
        garis: 'from-forest-400 to-emerald-400 dark:from-forest-600 dark:to-emerald-600',
    },
    {
        nama: 'Peternakan',
        emoji: '🐄',
        isi: 'Hitung modal ternak, pakan, kandang, dan estimasi keuntungan untuk usaha peternakan kamu.',
        latar: 'from-amber-100 to-yellow-100 dark:from-amber-900/50 dark:to-yellow-900/50',
        garis: 'from-amber-400 to-yellow-400 dark:from-amber-600 dark:to-yellow-600',
    },
];

const langkah = [
    {
        judul: 'Pilih Sektor Usaha',
        isi: 'Mulai dari budidaya lele. Kalkulator perkebunan dan peternakan segera hadir.',
    },
    {
        judul: 'Masukkan Data Modal',
        isi: 'Isi data sederhana seperti jumlah bibit, harga pakan, biaya kolam, dan harga jual.',
    },
    {
        judul: 'Dapatkan Estimasi',
        isi: 'Lihat total modal, biaya per siklus, estimasi panen, dan potensi keuntungan.',
    },
];

const faq = [
    {
        tanya: 'Apakah CapitalFarm benar-benar gratis?',
        jawab: 'Ya, CapitalFarm 100% gratis tanpa biaya tersembunyi. Semua fitur kalkulasi bisa kamu gunakan tanpa perlu mendaftar atau berlangganan.',
    },
    {
        tanya: 'Data saya aman tidak?',
        jawab: 'Data yang kamu masukkan dikirim ke server hanya untuk dihitung, lalu hasilnya langsung ditampilkan. Kami tidak menyimpan data atau hasil kalkulasi kamu.',
    },
    {
        tanya: 'Apakah bisa dipakai di HP?',
        jawab: 'Tentu! CapitalFarm nyaman dibuka dari HP, tablet, maupun komputer. Cukup buka website ini di browser kamu.',
    },
    {
        tanya: 'Apakah hasil kalkulasinya akurat?',
        jawab: 'Hasilnya adalah estimasi dan bergantung pada angka yang kamu isi. Angka awal di formulir hanya contoh, jadi ganti dengan harga di daerahmu dan gunakan hasilnya sebagai referensi perencanaan.',
    },
];

function Lencana({ children }: { children: ReactNode }) {
    return (
        <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-700 dark:bg-forest-900/50 dark:text-forest-300">
            {children}
        </span>
    );
}

function JudulBagian({ lencana, judul, isi }: { lencana: string; judul: string; isi?: string }) {
    return (
        <div className="mx-auto max-w-2xl text-center">
            <Lencana>{lencana}</Lencana>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                {judul}
            </h2>
            {isi && <p className="mt-4 leading-relaxed text-stone-600 dark:text-stone-400">{isi}</p>}
        </div>
    );
}

function Hero() {
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
            <div className="absolute inset-0 bg-gradient-to-br from-forest-50 via-white to-stone-100 dark:from-forest-950 dark:via-stone-950 dark:to-stone-950" />
            <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-forest-200/30 blur-3xl dark:bg-forest-800/10" />
            <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl dark:bg-amber-800/10" />
            <div className="relative z-10 container py-20 lg:py-32">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3 py-1.5 text-xs font-semibold text-forest-700 dark:bg-forest-900/50 dark:text-forest-300">
                            <Ikon nama="centang" className="h-3.5 w-3.5" />
                            Kalkulator Modal Agribisnis
                        </span>
                        <h1 className="mt-6 text-4xl leading-tight font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-white">
                            Hitung Modal & Untung
                            <br />
                            <span className="text-forest-600 dark:text-forest-400">Usaha Tani</span>,
                            <br />
                            Sebelum Kamu Mulai
                        </h1>
                        <p className="mt-6 max-w-lg text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
                            CapitalFarm membantu petani dan peternak menghitung estimasi modal, biaya operasional, dan
                            potensi keuntungan usaha — gratis, tanpa perlu paham akuntansi. Tersedia sekarang untuk
                            budidaya lele.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/kalkulator/lele"
                                className="inline-flex items-center gap-2 rounded-xl bg-forest-600 px-6 py-3 font-semibold text-white shadow-lg shadow-forest-600/25 transition-colors hover:bg-forest-700"
                            >
                                Mulai Hitung Sekarang
                                <Ikon nama="panah" className="h-4 w-4" />
                            </Link>
                            <a
                                href="#tentang"
                                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 px-6 py-3 font-semibold text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                            >
                                Pelajari Dulu
                            </a>
                        </div>
                        <div className="mt-10 flex items-center divide-x divide-stone-200 text-sm dark:divide-stone-700">
                            {angkaHero.map(({ nilai, label }) => (
                                <div key={label} className="px-4 first:pl-0 sm:px-8">
                                    <span className="text-2xl font-bold text-stone-900 dark:text-white">{nilai}</span>
                                    <span className="block text-stone-500 dark:text-stone-400">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative mx-auto aspect-square w-full max-w-lg">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-forest-400/20 to-forest-600/20 blur-2xl dark:from-forest-500/10 dark:to-forest-800/10" />
                        <div className="relative h-full w-full">
                            <IlustrasiHero />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Faq() {
    const [terbuka, setTerbuka] = useState<number | null>(null);

    return (
        <section id="faq" className="py-20 lg:py-28">
            <div className="mx-auto max-w-3xl px-6">
                <JudulBagian lencana="FAQ" judul="Pertanyaan Umum" />
                <div className="mt-12 space-y-4">
                    {faq.map(({ tanya, jawab }, i) => {
                        const aktif = terbuka === i;

                        return (
                            <div
                                key={tanya}
                                className={`overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 ${
                                    aktif ? 'ring-1 ring-forest-200 dark:ring-forest-800' : ''
                                }`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={aktif}
                                    aria-controls={`faq-${i}`}
                                    onClick={() => setTerbuka(aktif ? null : i)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-50 dark:text-white dark:hover:bg-stone-800/50"
                                >
                                    {tanya}
                                    <Ikon
                                        nama="chevron"
                                        className={`h-5 w-5 shrink-0 text-stone-400 transition-transform duration-300 ${aktif ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <p
                                    id={`faq-${i}`}
                                    hidden={!aktif}
                                    className="px-6 pb-5 text-sm leading-relaxed text-stone-500 dark:text-stone-400"
                                >
                                    {jawab}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default function Beranda() {
    return (
        <SiteLayout>
            <Hero />

            <section id="tentang" className="py-20 lg:py-28">
                <div className="container">
                    <JudulBagian
                        lencana="Mengapa CapitalFarm?"
                        judul="Kenapa Harus Pakai CapitalFarm?"
                        isi="Kami percaya setiap petani dan peternak berhak merencanakan usaha dengan perhitungan yang jelas — tanpa biaya mahal."
                    />
                    <div className="mt-16 grid gap-8 sm:grid-cols-3">
                        {keunggulan.map(({ ikon, judul, isi }) => (
                            <div
                                key={judul}
                                className="group rounded-2xl border border-stone-200 bg-white p-8 transition-all duration-300 hover:border-forest-200 hover:shadow-lg hover:shadow-forest-500/5 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-forest-800"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-100 text-forest-600 transition-transform duration-300 group-hover:scale-110 dark:bg-forest-900/50 dark:text-forest-400">
                                    <Ikon nama={ikon} className="h-6 w-6" />
                                </div>
                                <h3 className="mt-5 text-lg font-semibold text-stone-900 dark:text-white">{judul}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">{isi}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="sektor" className="bg-stone-100/50 py-20 lg:py-28 dark:bg-stone-900/50">
                <div className="container">
                    <JudulBagian
                        lencana="Sektor Usaha"
                        judul="Pilih Sektor Usaha Kamu"
                        isi="Kalkulator budidaya lele sudah bisa dipakai. Dua sektor lain sedang kami siapkan."
                    />
                    <div className="mt-16 grid gap-8 sm:grid-cols-3">
                        {sektor.map(({ nama, emoji, isi, href, latar, garis }) => (
                            <div
                                key={nama}
                                className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-8 transition-all duration-300 hover:border-forest-200 hover:shadow-xl hover:shadow-forest-500/10 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-forest-800"
                            >
                                <div
                                    aria-hidden="true"
                                    className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br text-2xl transition-transform duration-300 group-hover:scale-110 ${latar}`}
                                >
                                    {emoji}
                                </div>
                                <h3 className="mt-5 text-xl font-semibold text-stone-900 dark:text-white">{nama}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">{isi}</p>
                                {href ? (
                                    <Link
                                        href={href}
                                        className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-600 transition-colors hover:text-forest-700 dark:text-forest-400 dark:hover:text-forest-300"
                                    >
                                        Hitung Sekarang
                                        <Ikon
                                            nama="panah"
                                            className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                                        />
                                    </Link>
                                ) : (
                                    <p className="mt-6 text-sm font-semibold text-stone-500 dark:text-stone-400">
                                        Segera hadir
                                    </p>
                                )}
                                <div
                                    className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100 ${garis}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="cara-kerja" className="py-20 lg:py-28">
                <div className="container">
                    <JudulBagian
                        lencana="Cara Kerja"
                        judul="Cukup 3 Langkah Sederhana"
                        isi="Tidak perlu bingung dengan rumus atau spreadsheet. CapitalFarm membuat semuanya mudah."
                    />
                    <ol className="mt-16 grid gap-8 sm:grid-cols-3 lg:gap-12">
                        {langkah.map(({ judul, isi }, i) => (
                            <li key={judul} className="relative text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-100 text-2xl font-bold text-forest-600 dark:bg-forest-900/50 dark:text-forest-400">
                                    0{i + 1}
                                </div>
                                <h3 className="mt-6 text-lg font-semibold text-stone-900 dark:text-white">{judul}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">{isi}</p>
                                {i < langkah.length - 1 && (
                                    <div className="absolute top-8 left-[60%] hidden w-[80%] border-t-2 border-dashed border-forest-200 lg:block dark:border-forest-800" />
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <Faq />
        </SiteLayout>
    );
}
