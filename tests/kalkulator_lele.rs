use app::kalkulator::lele::{InputLele, hitung};
use laravel::testing::prelude::*;

fn contoh() -> InputLele {
    InputLele {
        jumlah_bibit: 1000,
        harga_bibit: 300,
        tingkat_hidup: "85".parse().unwrap(),
        ekor_per_kg: 8,
        fcr: "1.1".parse().unwrap(),
        harga_pakan: 12_500,
        biaya_kolam: 1_500_000,
        umur_kolam: 10,
        biaya_lain: 300_000,
        harga_jual: 24_000,
    }
}

const FORM: [(&str, &str); 10] = [
    ("jumlah_bibit", "1000"),
    ("harga_bibit", "300"),
    ("tingkat_hidup", "85"),
    ("ekor_per_kg", "8"),
    ("fcr", "1.1"),
    ("harga_pakan", "12500"),
    ("biaya_kolam", "1500000"),
    ("umur_kolam", "10"),
    ("biaya_lain", "300000"),
    ("harga_jual", "24000"),
];

#[test]
fn menghitung_satu_siklus() {
    let hasil = hitung(&contoh());

    assert_eq!(hasil.panen_ekor, 850);
    assert_eq!(hasil.panen_kg, "106.25".parse().unwrap());
    assert_eq!(hasil.pakan_kg, "116.88".parse().unwrap());
    assert_eq!(hasil.biaya_bibit, 300_000);
    assert_eq!(hasil.biaya_pakan, 1_460_938);
    assert_eq!(hasil.penyusutan_kolam, 150_000);
    assert_eq!(hasil.modal_awal, 3_560_938);
    assert_eq!(hasil.biaya_siklus, 2_210_938);
    assert_eq!(hasil.pendapatan, 2_550_000);
    assert_eq!(hasil.keuntungan, 339_062);
    assert_eq!(hasil.roi, Some("15.3".parse().unwrap()));
    assert_eq!(hasil.titik_impas, Some(20_809));
    assert_eq!(hasil.balik_modal_siklus, Some(4));
}

#[test]
fn usaha_rugi_tidak_pernah_balik_modal() {
    let hasil = hitung(&InputLele {
        harga_jual: 10_000,
        ..contoh()
    });

    assert_eq!(hasil.keuntungan, -1_148_438);
    assert_eq!(hasil.balik_modal_siklus, None);
}

#[test]
fn tanpa_biaya_tidak_membagi_dengan_nol() {
    let hasil = hitung(&InputLele {
        harga_bibit: 0,
        harga_pakan: 0,
        biaya_kolam: 0,
        biaya_lain: 0,
        ..contoh()
    });

    assert_eq!(hasil.roi, None);
    assert_eq!(hasil.titik_impas, Some(0));
    assert_eq!(hasil.balik_modal_siklus, None);
}

#[test]
fn batas_atas_validasi_tidak_meluap() {
    let hasil = hitung(&InputLele {
        jumlah_bibit: 10_000_000,
        harga_bibit: 1_000_000,
        tingkat_hidup: "100".parse().unwrap(),
        ekor_per_kg: 1,
        fcr: "5".parse().unwrap(),
        harga_pakan: 1_000_000,
        biaya_kolam: 100_000_000_000,
        umur_kolam: 1,
        biaya_lain: 100_000_000_000,
        harga_jual: 10_000_000,
    });

    assert_eq!(hasil.pendapatan, 100_000_000_000_000);
}

#[laravel::test]
async fn halaman_awal_belum_punya_hasil(app: Application) {
    app.get("/kalkulator/lele")
        .await
        .assert_inertia()
        .component("Kalkulator/Lele")
        .equals("hasil", json!(null));
}

#[laravel::test]
async fn mengirim_formulir_menampilkan_hasil(app: Application) {
    app.post("/kalkulator/lele")
        .form(FORM)
        .await
        .assert_inertia()
        .component("Kalkulator/Lele")
        .equals("hasil.keuntungan", 339_062)
        .equals("hasil.panen_kg", "106.25");
}

#[laravel::test]
async fn data_salah_ditolak_dengan_pesan_indonesia(app: Application) {
    let form = FORM.map(|(nama, nilai)| match nama {
        "tingkat_hidup" => (nama, "150"),
        "jumlah_bibit" => (nama, ""),
        "umur_kolam" => (nama, "0"),
        "harga_jual" => (nama, "mahal"),
        _ => (nama, nilai),
    });

    let isi = app
        .post("/kalkulator/lele")
        .json(form.into_iter().collect::<std::collections::HashMap<_, _>>())
        .await
        .assert_status(422)
        .json();

    assert_eq!(isi["errors"]["jumlah_bibit"][0], "Jumlah bibit wajib diisi.");
    assert_eq!(isi["errors"]["tingkat_hidup"][0], "Tingkat hidup maksimal 100.");
    assert_eq!(isi["errors"]["umur_kolam"][0], "Umur kolam minimal 1.");
    assert_eq!(
        isi["errors"]["harga_jual"][0],
        "Harga jual harus berupa bilangan bulat."
    );
}
