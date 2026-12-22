const rupiahFormat = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const angkaFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });

export const rupiah = (nilai: number) => rupiahFormat.format(nilai);

export const angka = (nilai: number | string) => angkaFormat.format(Number(nilai));
