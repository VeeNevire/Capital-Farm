import { Link } from '@inertiajs/react';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-5xl font-bold text-forest-600 dark:text-forest-400">{error.status}</p>
            <h1 className="text-lg text-stone-600 dark:text-stone-400">
                {error.status === 404 ? 'Halaman tidak ditemukan.' : 'Terjadi kesalahan. Coba lagi sebentar lagi.'}
            </h1>
            <Link href="/" className="font-semibold text-forest-600 hover:underline dark:text-forest-400">
                Kembali ke beranda
            </Link>
        </main>
    );
}
