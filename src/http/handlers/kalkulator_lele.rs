use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::numeric::Decimal;
use laravel::prelude::*;

use crate::kalkulator::lele::{self, HasilLele, InputLele};

#[laravel::input]
#[validate(anyone)]
pub struct HitungLele {
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(100).message(":Attribute minimal 100."),
        max_value(10_000_000).message(":Attribute maksimal 10.000.000."),
        label = "jumlah bibit",
        invalid = "Jumlah bibit harus berupa bilangan bulat."
    )]
    jumlah_bibit: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(0).message(":Attribute minimal 0."),
        max_value(1_000_000).message(":Attribute maksimal 1.000.000."),
        label = "harga bibit",
        invalid = "Harga bibit harus berupa bilangan bulat."
    )]
    harga_bibit: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(1).message(":Attribute minimal 1."),
        max_value(100).message(":Attribute maksimal 100."),
        label = "tingkat hidup",
        invalid = "Tingkat hidup harus berupa angka."
    )]
    tingkat_hidup: Decimal,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(1).message(":Attribute minimal 1."),
        max_value(50).message(":Attribute maksimal 50."),
        label = "ukuran panen",
        invalid = "Ukuran panen harus berupa bilangan bulat."
    )]
    ekor_per_kg: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(0.5).message(":Attribute minimal 0,5."),
        max_value(5).message(":Attribute maksimal 5."),
        label = "FCR",
        invalid = "FCR harus berupa angka."
    )]
    fcr: Decimal,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(0).message(":Attribute minimal 0."),
        max_value(1_000_000).message(":Attribute maksimal 1.000.000."),
        label = "harga pakan",
        invalid = "Harga pakan harus berupa bilangan bulat."
    )]
    harga_pakan: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(0).message(":Attribute minimal 0."),
        max_value(100_000_000_000).message(":Attribute maksimal 100.000.000.000."),
        label = "biaya kolam",
        invalid = "Biaya kolam harus berupa bilangan bulat."
    )]
    biaya_kolam: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(1).message(":Attribute minimal 1."),
        max_value(200).message(":Attribute maksimal 200."),
        label = "umur kolam",
        invalid = "Umur kolam harus berupa bilangan bulat."
    )]
    umur_kolam: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(0).message(":Attribute minimal 0."),
        max_value(100_000_000_000).message(":Attribute maksimal 100.000.000.000."),
        label = "biaya lain",
        invalid = "Biaya lain harus berupa bilangan bulat."
    )]
    biaya_lain: i64,
    #[validate(
        required.message(":Attribute wajib diisi."),
        min_value(0).message(":Attribute minimal 0."),
        max_value(10_000_000).message(":Attribute maksimal 10.000.000."),
        label = "harga jual",
        invalid = "Harga jual harus berupa bilangan bulat."
    )]
    harga_jual: i64,
}

impl From<HitungLele> for InputLele {
    fn from(form: HitungLele) -> Self {
        Self {
            jumlah_bibit: form.jumlah_bibit,
            harga_bibit: form.harga_bibit,
            tingkat_hidup: form.tingkat_hidup,
            ekor_per_kg: form.ekor_per_kg,
            fcr: form.fcr,
            harga_pakan: form.harga_pakan,
            biaya_kolam: form.biaya_kolam,
            umur_kolam: form.umur_kolam,
            biaya_lain: form.biaya_lain,
            harga_jual: form.harga_jual,
        }
    }
}

pub async fn show() -> Page {
    halaman(None)
}

/// Merender hasil langsung tanpa redirect, supaya data pengguna tidak perlu disimpan di mana pun.
pub async fn store(Valid(form): Valid<HitungLele>) -> Page {
    halaman(Some(lele::hitung(&form.into())))
}

fn halaman(hasil: Option<HasilLele>) -> Page {
    head::merge(
        Head::new()
            .title("Kalkulator Budidaya Lele")
            .description("Hitung modal bibit, pakan, kolam, dan estimasi keuntungan budidaya lele."),
    );

    inertia::render("Kalkulator/Lele", props! { hasil })
}
