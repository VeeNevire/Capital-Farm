use laravel::testing::prelude::*;

#[laravel::test]
async fn beranda_tampil(app: Application) {
    app.get("/").await.assert_ok().assert_inertia().component("Beranda");
}
