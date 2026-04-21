// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    
    // Ambil elemen link
    const tombol = document.querySelector("a");

    // Event saat tombol diklik
    tombol.addEventListener("click", function (event) {
        event.preventDefault(); // Mencegah langsung pindah halaman

        alert("Kamu akan menuju halaman profil!");

        // Pindah ke halaman profil setelah klik OK
        window.location.href = "profil.html";
    });

    // tekan teks untuk mengubah teks judul
    const judul = document.querySelector("h1");
    judul.addEventListener("click", function () {
        judul.textContent = "Selamat Datang di Web Saya!";
    });

});