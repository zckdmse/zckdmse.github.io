
const daftarPuisi = [

    {
        judul: "Matamu Memikat",
        penulis: "Rizki Pebriyan",
        isi: `Matamu memikat..
Tawamu mengikat..
Bohong jika aku tak terpikat.

Namun dayaku hanya sebatas pandang.
Tanpa hak untuk memiliki,
Tanpa kuasa untuk menyayangi.

Aku hanya seseorang
Yang diam-diam mengagumi keindahanmu.
Meski tak pernah tahu,
Apakah namaku singgah di hatimu.`
    },

    {
        judul: "Tentang Rindu",
        penulis: "Rizki Pebriyan",
        isi: `Ada rindu yang tak pernah selesai,
Meski malam berganti pagi.

Ada nama yang tetap tinggal,
Meski jarak memisahkan langkah.

Aku tak meminta kau kembali,
Hanya berharap kau mengerti,
Bahwa beberapa kenangan
Tak mudah hilang dari hati.`
    },

    {
        judul: "Cinta yang Sederhana",
        penulis: "Rizki Pebriyan",
        isi: `Aku tak menjanjikan langit,
Ataupun bintang untuk kau miliki.

Aku hanya ingin menjadi tempat,
Di mana lelahmu dapat berhenti.

Sebab cinta bukan tentang sempurna,
Melainkan tentang dua manusia
Yang terus belajar memahami,
Meski tak selalu sejalan.`
    },

    {
        judul: "Batas Mengagumi",
        penulis: "Rizki Pebriyan",
        isi: `Aku tahu ada batas
Antara ingin dan memiliki.

Maka biarlah rasa ini
Menjadi rahasia yang kusimpan sendiri.

Tak perlu kau membalas,
Tak harus kau memahami.

Cukup izinkan aku mengagumi,
Dari jarak yang tak mengganggu hati.`
    },

    {
        judul: "Jika Kelak",
        penulis: "Rizki Pebriyan",
        isi: `Jika kelak kita bertemu kembali,
Semoga bukan lagi sebagai dua asing.

Semoga ada cerita yang tersisa,
Tentang segala hal yang pernah kita jaga.

Namun jika takdir memilih berbeda,
Aku akan belajar menerima.

Sebab tak semua yang dicintai
Ditakdirkan untuk dimiliki.`
    }

];

let indeksPuisi = 0;

// Menampilkan daftar puisi
function tampilkanDaftar() {

    const container =
        document.getElementById("daftar-puisi");

    container.innerHTML = "";

    daftarPuisi.forEach((puisi, index) => {

        container.innerHTML += `
            <div class="kartu">
                <h3>${puisi.judul}</h3>

                <p>
                    ${puisi.isi.substring(0, 65)}...
                </p>

                <button onclick="bacaPuisi(${index})">
                    Baca Puisi
                </button>
            </div>
        `;

    });

}

// Membaca puisi
function bacaPuisi(index) {

    indeksPuisi = index;

    const puisi = daftarPuisi[index];

    document.getElementById("judul-puisi")
        .innerText = puisi.judul;

    document.getElementById("penulis")
        .innerText = "Oleh: " + puisi.penulis;

    document.getElementById("teks-puisi")
        .innerText = puisi.isi;

    document.getElementById("pembaca")
        .classList.add("aktif");

    document.getElementById("pembaca")
        .scrollIntoView({ behavior: "smooth" });

}

// Puisi berikutnya
function puisiBerikutnya() {

    indeksPuisi++;

    if (indeksPuisi >= daftarPuisi.length) {
        indeksPuisi = 0;
    }

    bacaPuisi(indeksPuisi);

}

// Puisi sebelumnya
function puisiSebelumnya() {

    indeksPuisi--;

    if (indeksPuisi < 0) {
        indeksPuisi = daftarPuisi.length - 1;
    }

    bacaPuisi(indeksPuisi);

}

// Menutup pembaca
function tutupPuisi() {

    document.getElementById("pembaca")
        .classList.remove("aktif");

    document.getElementById("koleksi")
        .scrollIntoView({ behavior: "smooth" });

}

// Jalankan website
tampilkanDaftar();


