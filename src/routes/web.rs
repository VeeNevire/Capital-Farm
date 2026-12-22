use laravel::prelude::*;

use crate::http::handlers::{beranda, kalkulator_lele};

pub fn routes(route: &mut Router) {
    route.get("/", beranda::show);

    route.get("/kalkulator/lele", kalkulator_lele::show);
    route.post("/kalkulator/lele", kalkulator_lele::store);

    route.fallback(async || laravel::abort(404));
}
