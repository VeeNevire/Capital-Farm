use laravel::numeric::Decimal;
use serde::Serialize;

/// Data satu siklus budidaya lele. Semua uang dalam rupiah utuh.
#[derive(Debug, Clone)]
pub struct InputLele {
    pub jumlah_bibit: i64,
    pub harga_bibit: i64,
    /// Persentase bibit yang hidup sampai panen (1–100).
    pub tingkat_hidup: Decimal,
    /// Jumlah ekor dalam satu kilogram saat panen, minimal 1.
    pub ekor_per_kg: i64,
    /// Kilogram pakan untuk menghasilkan satu kilogram ikan.
    pub fcr: Decimal,
    pub harga_pakan: i64,
    pub biaya_kolam: i64,
    /// Berapa siklus kolam bisa dipakai, minimal 1.
    pub umur_kolam: i64,
    pub biaya_lain: i64,
    pub harga_jual: i64,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct HasilLele {
    pub panen_ekor: i64,
    pub panen_kg: Decimal,
    pub pakan_kg: Decimal,
    pub biaya_bibit: i64,
    pub biaya_pakan: i64,
    pub biaya_lain: i64,
    pub penyusutan_kolam: i64,
    /// Uang yang harus disiapkan untuk siklus pertama, termasuk kolam.
    pub modal_awal: i64,
    /// Biaya satu siklus, dengan kolam dihitung sebagai penyusutan.
    pub biaya_siklus: i64,
    pub pendapatan: i64,
    pub keuntungan: i64,
    /// Keuntungan dibanding biaya siklus, dalam persen.
    pub roi: Option<Decimal>,
    /// Harga jual per kilogram agar tidak untung dan tidak rugi.
    pub titik_impas: Option<i64>,
    /// Jumlah siklus sampai biaya kolam kembali.
    pub balik_modal_siklus: Option<i64>,
}

pub fn hitung(input: &InputLele) -> HasilLele {
    let panen_ekor = bulat_ke_bawah(&(Decimal::from(input.jumlah_bibit) * &input.tingkat_hidup / Decimal::from(100)));
    let panen_kg = Decimal::from(panen_ekor) / Decimal::from(input.ekor_per_kg);
    let pakan_kg = &panen_kg * &input.fcr;

    let biaya_bibit = input.jumlah_bibit * input.harga_bibit;
    let biaya_pakan = bulat(&(&pakan_kg * Decimal::from(input.harga_pakan)));
    let penyusutan_kolam = bulat(&(Decimal::from(input.biaya_kolam) / Decimal::from(input.umur_kolam)));

    let biaya_tunai = biaya_bibit + biaya_pakan + input.biaya_lain;
    let biaya_siklus = biaya_tunai + penyusutan_kolam;
    let pendapatan = bulat(&(&panen_kg * Decimal::from(input.harga_jual)));
    let keuntungan = pendapatan - biaya_siklus;
    let sisa_tunai = pendapatan - biaya_tunai;

    HasilLele {
        panen_ekor,
        biaya_bibit,
        biaya_pakan,
        biaya_lain: input.biaya_lain,
        penyusutan_kolam,
        modal_awal: input.biaya_kolam + biaya_tunai,
        biaya_siklus,
        pendapatan,
        keuntungan,
        roi: (biaya_siklus > 0)
            .then(|| (Decimal::from(keuntungan) * Decimal::from(100) / Decimal::from(biaya_siklus)).round(1)),
        titik_impas: (panen_ekor > 0).then(|| bulat(&(Decimal::from(biaya_siklus) / &panen_kg))),
        balik_modal_siklus: (input.biaya_kolam > 0 && sisa_tunai > 0)
            .then(|| (input.biaya_kolam + sisa_tunai - 1) / sisa_tunai),
        panen_kg: panen_kg.round(2),
        pakan_kg: pakan_kg.round(2),
    }
}

fn bulat(nilai: &Decimal) -> i64 {
    nilai.round(0).to_i64().expect("nilai rupiah dibatasi oleh validasi")
}

fn bulat_ke_bawah(nilai: &Decimal) -> i64 {
    nilai.to_i64().expect("jumlah ekor dibatasi oleh validasi")
}
