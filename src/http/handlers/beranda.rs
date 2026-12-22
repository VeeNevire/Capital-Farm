use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    head::merge(
        Head::new()
            .exact_title("CapitalFarm — Hitung Modal & Untung Usaha Tani")
            .description(
                "Kalkulator gratis untuk menghitung modal, biaya, dan potensi keuntungan usaha tani dan ternak.",
            ),
    );

    inertia::render("Beranda", props! {})
}
