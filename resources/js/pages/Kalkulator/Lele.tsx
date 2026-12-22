import { useForm } from '@inertiajs/react';
import { type FormEvent, useEffect, useRef } from 'react';
import SiteLayout from '@/layouts/SiteLayout';
import { angka, rupiah } from '@/lib/format';

interface Hasil {
    panen_ekor: number;
    panen_kg: string;
    pakan_kg: string;
    biaya_bibit: number;
    biaya_pakan: number;
    biaya_lain: number;
    penyusutan_kolam: number;
    modal_awal: number;
    biaya_siklus: number;
    pendapatan: number;
    keuntungan: number;
    roi: string | null;
    titik_impas: number | null;
    balik_modal_siklus: number | null;
}

const contoh = {
    jumlah_bibit: '1000',
    harga_bibit: '300',
    tingkat_hidup: '85',
    ekor_per_kg: '8',
    fcr: '1.1',
    harga_pakan: '12500',
    biaya_kolam: '1500000',
    umur_kolam: '10',
    biaya_lain: '300000',
    harga_jual: '24000',
};

type NamaIsian = keyof typeof contoh;

interface Isian {
    nama: NamaIsian;
    label: string;
    satuan: string;
    min: number;
    max: number;
    langkah?: string;
    bantuan?: string;
}

const kelompok: { judul: string; isian: Isian[] }[] = [
    {
        judul: 'Bibit',
        isian: [
            { nama: 'jumlah_bibit', label: 'Jumlah bibit', satuan: 'ekor', min: 100, max: 10_000_000 },
            { nama: 'harga_bibit', label: 'Harga bibit', satuan: 'Rp/ekor', min: 0, max: 1_000_000 },
            {
                nama: 'tingkat_hidup',
                label: 'Tingkat hidup',
                satuan: '%',
                min: 1,
                max: 100,
                langkah: 'any',
                bantuan: 'Berapa persen bibit yang hidup sampai panen.',
            },
        ],
    },
    {
        judul: 'Pakan',
        isian: [
            { nama: 'harga_pakan', label: 'Harga pakan', satuan: 'Rp/kg', min: 0, max: 1_000_000 },
            {
                nama: 'fcr',
                label: 'Kebutuhan pakan (FCR)',
                satuan: 'kg pakan/kg ikan',
                min: 0.5,
                max: 5,
                langkah: 'any',
                bantuan: 'Kilogram pakan untuk menghasilkan 1 kg ikan.',
            },
        ],
    },
    {
        judul: 'Kolam & biaya lain',
        isian: [
            { nama: 'biaya_kolam', label: 'Biaya membuat kolam', satuan: 'Rp', min: 0, max: 100_000_000_000 },
            {
                nama: 'umur_kolam',
                label: 'Umur pakai kolam',
                satuan: 'siklus',
                min: 1,
                max: 200,
                bantuan: 'Berapa kali panen sebelum kolam perlu diganti.',
            },
            {
                nama: 'biaya_lain',
                label: 'Biaya lain per siklus',
                satuan: 'Rp',
                min: 0,
                max: 100_000_000_000,
                bantuan: 'Listrik, obat, vitamin, dan tenaga kerja.',
            },
        ],
    },
    {
        judul: 'Panen',
        isian: [
            {
                nama: 'ekor_per_kg',
                label: 'Ukuran panen',
                satuan: 'ekor/kg',
                min: 1,
                max: 50,
                bantuan: 'Berapa ekor lele dalam 1 kg.',
            },
            { nama: 'harga_jual', label: 'Harga jual', satuan: 'Rp/kg', min: 0, max: 10_000_000 },
        ],
    },
];

const kartu = 'rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900';

function Baris({ label, nilai, tebal = false }: { label: string; nilai: string; tebal?: boolean }) {
    return (
        <div
            className={`flex justify-between gap-4 py-2.5 text-sm ${tebal ? 'font-semibold text-stone-900 dark:text-white' : 'text-stone-600 dark:text-stone-400'}`}
        >
            <dt>{label}</dt>
            <dd className="text-right tabular-nums">{nilai}</dd>
        </div>
    );
}

function PanelHasil({ hasil }: { hasil: Hasil }) {
    const untung = hasil.keuntungan >= 0;

    return (
        <>
            <p className="text-sm text-stone-500 dark:text-stone-400">
                {untung ? 'Perkiraan untung per siklus' : 'Perkiraan rugi per siklus'}
            </p>
            <p
                className={`mt-1 text-3xl font-bold tabular-nums sm:text-4xl ${untung ? 'text-forest-600 dark:text-forest-400' : 'text-red-600 dark:text-red-400'}`}
            >
                {rupiah(Math.abs(hasil.keuntungan))}
            </p>
            {hasil.roi !== null && (
                <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                    {angka(hasil.roi)}% dari biaya per siklus
                </p>
            )}

            <div className="mt-6 rounded-xl bg-forest-50 p-4 dark:bg-forest-950/50">
                <p className="text-sm text-stone-600 dark:text-stone-400">Modal awal yang perlu disiapkan</p>
                <p className="mt-0.5 text-xl font-bold text-stone-900 tabular-nums dark:text-white">
                    {rupiah(hasil.modal_awal)}
                </p>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    Seluruh biaya kolam, bibit, pakan, dan biaya lain siklus pertama.
                </p>
            </div>

            <dl className="mt-6 divide-y divide-stone-100 dark:divide-stone-800">
                <Baris label="Panen" nilai={`${angka(hasil.panen_kg)} kg (${angka(hasil.panen_ekor)} ekor)`} />
                <Baris label="Kebutuhan pakan" nilai={`${angka(hasil.pakan_kg)} kg`} />
                <Baris label="Biaya bibit" nilai={rupiah(hasil.biaya_bibit)} />
                <Baris label="Biaya pakan" nilai={rupiah(hasil.biaya_pakan)} />
                <Baris label="Biaya lain" nilai={rupiah(hasil.biaya_lain)} />
                <Baris label="Penyusutan kolam" nilai={rupiah(hasil.penyusutan_kolam)} />
                <Baris label="Total biaya per siklus" nilai={rupiah(hasil.biaya_siklus)} tebal />
                <Baris label="Pendapatan" nilai={rupiah(hasil.pendapatan)} tebal />
                {hasil.titik_impas !== null && (
                    <Baris label="Harga jual impas" nilai={`${rupiah(hasil.titik_impas)}/kg`} />
                )}
                {hasil.balik_modal_siklus !== null && (
                    <Baris label="Biaya kolam kembali setelah" nilai={`${angka(hasil.balik_modal_siklus)} siklus`} />
                )}
            </dl>
        </>
    );
}

export default function Lele({ hasil }: { hasil: Hasil | null }) {
    const { data, setData, post, processing, errors, isDirty } = useForm(contoh);
    const panel = useRef<HTMLElement>(null);

    useEffect(() => {
        if (hasil) panel.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, [hasil]);

    function kirim(event: FormEvent) {
        event.preventDefault();
        post('/kalkulator/lele', { preserveScroll: true, preserveState: true });
    }

    return (
        <SiteLayout>
            <div className="container pt-28 pb-20 lg:pt-36">
                <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-white">
                    Kalkulator Budidaya Lele
                </h1>
                <p className="mt-3 max-w-2xl leading-relaxed text-stone-600 dark:text-stone-400">
                    Angka di bawah hanya contoh. Ganti dengan harga di daerahmu, lalu tekan Hitung.
                </p>

                <div className="mt-10 grid items-start gap-8 lg:grid-cols-5">
                    <form onSubmit={kirim} noValidate className={`${kartu} space-y-8 lg:col-span-3`}>
                        {kelompok.map(({ judul, isian }) => (
                            <fieldset key={judul}>
                                <legend className="text-lg font-semibold text-stone-900 dark:text-white">
                                    {judul}
                                </legend>
                                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                                    {isian.map(({ nama, label, satuan, min, max, langkah = '1', bantuan }) => {
                                        const galat = errors[nama];
                                        const uang = satuan.startsWith('Rp') && data[nama] !== '';

                                        return (
                                            <div key={nama}>
                                                <label
                                                    htmlFor={nama}
                                                    className="flex justify-between gap-2 text-sm font-medium text-stone-700 dark:text-stone-300"
                                                >
                                                    {label}
                                                    <span className="font-normal text-stone-500 dark:text-stone-400">
                                                        {satuan}
                                                    </span>
                                                </label>
                                                <input
                                                    id={nama}
                                                    name={nama}
                                                    type="number"
                                                    inputMode={langkah === 'any' ? 'decimal' : 'numeric'}
                                                    min={min}
                                                    max={max}
                                                    step={langkah}
                                                    value={data[nama]}
                                                    onChange={(event) => setData(nama, event.target.value)}
                                                    aria-invalid={galat ? true : undefined}
                                                    aria-describedby={`${nama}-ket`}
                                                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-stone-900 tabular-nums focus:border-forest-500 focus:ring-2 focus:ring-forest-500/30 focus:outline-none aria-invalid:border-red-500 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
                                                />
                                                <p
                                                    id={`${nama}-ket`}
                                                    className={`mt-1.5 text-xs ${galat ? 'text-red-600 dark:text-red-400' : 'text-stone-500 dark:text-stone-400'}`}
                                                >
                                                    {galat ??
                                                        [uang && rupiah(Number(data[nama])), bantuan]
                                                            .filter(Boolean)
                                                            .join(' · ')}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </fieldset>
                        ))}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-xl bg-forest-600 px-6 py-3 font-semibold text-white shadow-lg shadow-forest-600/25 transition-colors hover:bg-forest-700 disabled:opacity-60"
                        >
                            {processing ? 'Menghitung…' : 'Hitung'}
                        </button>
                    </form>

                    <section
                        ref={panel}
                        aria-live="polite"
                        aria-label="Hasil perhitungan"
                        className={`${kartu} scroll-mt-24 lg:sticky lg:top-24 lg:col-span-2`}
                    >
                        {hasil ? (
                            <>
                                {isDirty && (
                                    <p className="mb-4 rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                                        Data sudah diubah. Tekan Hitung untuk memperbarui hasil.
                                    </p>
                                )}
                                <PanelHasil hasil={hasil} />
                            </>
                        ) : (
                            <p className="py-12 text-center text-sm text-stone-500 dark:text-stone-400">
                                Hasil perhitungan akan muncul di sini.
                            </p>
                        )}
                    </section>
                </div>
                <p className="mt-8 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                    Hasil ini estimasi, bukan jaminan keuntungan. Kebutuhan pakan dihitung dari seluruh berat panen.
                </p>
            </div>
        </SiteLayout>
    );
}
