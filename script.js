let genreAktif = "Semua";
let jumlahKeranjang = 0;

const container = document.getElementById("bukuContainer");
const search = document.getElementById("search");

function tampilBuku(data) {
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = `
      <h2 class="col-span-full text-center text-gray-500 text-2xl">
        Buku tidak ditemukan
      </h2>
    `;
    return;
  }

  data.forEach((buku) => {
    container.innerHTML += `
      <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 duration-300">

        <div class="h-64 bg-indigo-600 flex items-center justify-center text-white text-center p-4">
          <h2 class="text-2xl font-bold">
            ${buku.judul_buku}
          </h2>
        </div>

        <div class="p-5">

          <p><b>Penulis:</b> ${buku.penulis}</p>
          <p><b>Penerbit:</b> ${buku.penerbit}</p>
          <p><b>Genre:</b> ${buku.genre}</p>
          <p><b>Harga:</b> Rp${buku.harga.toLocaleString()}</p>
          <p><b>Stok:</b>
            <span id="stok-${buku.id}">
              ${buku.stok_buku}
            </span>
          </p>

          <button
            onclick="masukKeranjang(${buku.id})"
            class="w-full mt-4 bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
          >
            Masukkan Keranjang
          </button>

        </div>

      </div>
    `;
  });
}

function filterBuku() {
  let hasil = daftarBuku;

  if (genreAktif !== "Semua") {
    hasil = hasil.filter(
      (buku) => buku.genre === genreAktif
    );
  }

  const keyword = search.value.toLowerCase();

  hasil = hasil.filter((buku) =>

    buku.judul_buku.toLowerCase().includes(keyword) ||
    buku.penulis.toLowerCase().includes(keyword) ||
    buku.penerbit.toLowerCase().includes(keyword)

  );

  tampilBuku(hasil);
}

document.querySelectorAll(".genre-btn")
.forEach((btn) => {
  btn.addEventListener("click", function () {

    genreAktif = this.dataset.genre;

    document.querySelectorAll(".genre-btn")
    .forEach((b) => {
      b.classList.remove(
        "bg-white",
        "text-indigo-700"
      );
    });

    this.classList.add(
      "bg-white",
      "text-indigo-700"
    );

    filterBuku();
  });
});

search.addEventListener(
  "keyup",
  filterBuku
);

function masukKeranjang(id) {

  const buku = daftarBuku.find(
    (b) => b.id === id
  );

  if (buku.stok_buku <= 0) {
    alert("Stok habis!");
    return;
  }

  buku.stok_buku--;

  jumlahKeranjang++;

  document.getElementById(
    "jumlahKeranjang"
  ).innerText = jumlahKeranjang;

  document.getElementById(
    `stok-${id}`
  ).innerText = buku.stok_buku;
}

tampilBuku(daftarBuku);