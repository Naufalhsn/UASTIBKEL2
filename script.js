
// Format angka menjadi Rupiah
function rupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// Data harga tiket
const harga = {
    regular: 35000,
    vip: 75000
};

// Membuat kode unik untuk tiket
function buatKodeTiket(daftarKode) {
    let kode;

    do {
        kode = "ANF-" + Math.floor(1000 + Math.random() * 9000);
    } while (daftarKode.includes(kode));

    return kode;
}

// Halaman beli tiket
let jumlah = { regular: 0, vip: 0 };

function updatePesanan() {
    const subtotal = jumlah.regular * harga.regular + jumlah.vip * harga.vip;
    const biaya = subtotal * 0.05;
    const total = subtotal + biaya;
    const banyak = jumlah.regular + jumlah.vip;

    document.getElementById("regularQty").textContent = jumlah.regular;
    document.getElementById("vipQty").textContent = jumlah.vip;
    document.getElementById("totalQty").textContent = banyak;
    document.getElementById("subtotal").textContent = rupiah(subtotal);
    document.getElementById("fee").textContent = rupiah(biaya);
    document.getElementById("total").textContent = rupiah(total);
}

if (document.querySelector(".ticket-page")) {
    document.querySelectorAll("[data-change]").forEach(function(tombol) {
        tombol.addEventListener("click", function() {
            const jenis = tombol.dataset.ticket;
            jumlah[jenis] += Number(tombol.dataset.change);

            if (jumlah[jenis] < 0) jumlah[jenis] = 0;
            updatePesanan();
        });
    });

    document.getElementById("checkoutButton").addEventListener("click", function() {
        const banyak = jumlah.regular + jumlah.vip;

        if (banyak === 0) {
            alert("Pilih tiket terlebih dahulu.");
            return;
        }

        const subtotal = jumlah.regular * harga.regular + jumlah.vip * harga.vip;
        const biaya = subtotal * 0.05;

        const pesanan = {
            regular: jumlah.regular,
            vip: jumlah.vip,
            quantity: banyak,
            total: subtotal + biaya,
            status: "Menunggu Pembayaran"
        };

        sessionStorage.setItem("anufestOrder", JSON.stringify(pesanan));
        window.location.href = "pembayaran.html";
    });

    updatePesanan();
}

// Halaman pembayaran
if (document.getElementById("confirmPayment")) {
    const pesanan = JSON.parse(sessionStorage.getItem("anufestOrder"));

    if (!pesanan) {
        alert("Belum ada pesanan.");
        window.location.href = "belitiket.html";
    } else {
        document.getElementById("paymentQty").textContent = pesanan.quantity + " tiket";
        document.getElementById("paymentTotal").textContent = rupiah(pesanan.total);

        document.getElementById("confirmPayment").addEventListener("click", function() {
            pesanan.status = "Berhasil";
            pesanan.kodeTiket = [];

            for (let i = 0; i < pesanan.regular; i++) {
                pesanan.kodeTiket.push({
                    jenis: "Regular",
                    kode: buatKodeTiket(pesanan.kodeTiket.map(t => t.kode))
                });
            }

            for (let i = 0; i < pesanan.vip; i++) {
                pesanan.kodeTiket.push({
                    jenis: "VIP",
                    kode: buatKodeTiket(pesanan.kodeTiket.map(t => t.kode))
                });
            }

            sessionStorage.setItem("anufestTicket", JSON.stringify(pesanan));
            sessionStorage.removeItem("anufestOrder");
            window.location.href = "lihattiket.html";
        });
    }
}

// Menampilkan kode tiket
function tampilkanKode(jenis, tiket) {
    const daftar = tiket.kodeTiket.filter(function(item) {
        return item.jenis === jenis;
    });

    if (daftar.length === 0) {
        return "0 tiket";
    }

    let hasil = "";

    daftar.forEach(function(item) {
        hasil += `
            <div class="ticket-code">
                <span>1 tiket</span>
                <b>${item.kode}</b>
            </div>
        `;
    });

    return hasil;
}

// Halaman tiket saya
if (document.getElementById("myTickets")) {
    const tiket = JSON.parse(sessionStorage.getItem("anufestTicket"));
    const tempat = document.getElementById("myTickets");

    if (tiket) {
        tempat.innerHTML = `
            <h2>Pembelian Berhasil!</h2>
            <p>Status: <b>${tiket.status}</b></p>
            <p>Total tiket: <b>${tiket.quantity}</b></p>

            <div class="ticket-result">
                <b>Regular</b>
                ${tampilkanKode("Regular", tiket)}
            </div>

            <div class="ticket-result">
                <b>VIP</b>
                ${tampilkanKode("VIP", tiket)}
            </div>

            <h2>Total pembayaran: ${rupiah(tiket.total)}</h2>
        `;
    }
}

// Countdown ke hari acara
if (document.getElementById("countDays")) {
    const tanggalAcara = new Date("December 20, 2026 15:00:00").getTime();

    function hitungMundur() {
        const sisa = tanggalAcara - new Date().getTime();

        if (sisa <= 0) {
            document.getElementById("countDays").textContent = "00";
            document.getElementById("countHours").textContent = "00";
            document.getElementById("countMinutes").textContent = "00";
            document.getElementById("countSeconds").textContent = "00";
            return;
        }

        document.getElementById("countDays").textContent = Math.floor(sisa / 86400000);
        document.getElementById("countHours").textContent = Math.floor(sisa % 86400000 / 3600000);
        document.getElementById("countMinutes").textContent = Math.floor(sisa % 3600000 / 60000);
        document.getElementById("countSeconds").textContent = Math.floor(sisa % 60000 / 1000);
    }

    hitungMundur();
    setInterval(hitungMundur, 1000);
}


// Musik countdown
const musicButton = document.getElementById("musicButton");

if (musicButton) {
    const musik = document.getElementById("countdownMusic");
    const nextButton = document.getElementById("nextMusic");
    const prevButton = document.getElementById("prevMusic");

    const daftarLagu = [
        "assets/sanmusik.MP3",
        "assets/cruelmusik.MP3",
        "assets/baemusik.MP3",
        "assets/chapamusik.MP3"
    ];

    let laguSekarang = 0;

    function putarLagu() {
        musik.src = daftarLagu[laguSekarang];
        musik.play();
        musicButton.textContent = "Pause Music";
    }

    musicButton.addEventListener("click", function() {
        if (musik.paused) {
            musik.play();
            musicButton.textContent = "Pause Music";
        } else {
            musik.pause();
            musicButton.textContent = "Play Music";
        }
    });

    nextButton.addEventListener("click", function() {
        laguSekarang++;

        if (laguSekarang >= daftarLagu.length) {
            laguSekarang = 0;
        }

        putarLagu();
    });

    prevButton.addEventListener("click", function() {
        laguSekarang--;

        if (laguSekarang < 0) {
            laguSekarang = daftarLagu.length - 1;
        }

        putarLagu();
    });

    putarLagu();
}

// Musik saat poster di-hover
const poster = document.querySelectorAll(".artists img");
const artistMusic = document.getElementById("artistMusic");

if (artistMusic) {
    poster.forEach(function(gambar) {
        gambar.addEventListener("mouseenter", function() {
            artistMusic.src = gambar.dataset.music;
            artistMusic.play();
        });
    });

    document.querySelector(".artists").addEventListener("mouseleave", function() {
        artistMusic.pause();
        artistMusic.currentTime = 0;
    });
}
