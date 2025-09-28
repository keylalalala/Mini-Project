//soal pertama masih gampang
const kepalabaru = document.getElementById("kepala");
kepalabaru.textContent = "Seleksi ID Berhasil";

//soal kedua puyeng dikit
const produkbaru = document.getElementsByClassName("produk");
console.log('HTMLCollection: ', produkbaru);
Array.from(produkbaru).forEach(tambahan => {
    tambahan.textContent = '[UPDATED] ' + tambahan.textContent;
    tambahan.classList.add('tebal');
});

//soal ketiga mbuh lah mas
const newterjeda = document.querySelector(".terjeda");
newterjeda.style.backgroundColor = "yellow";

//soal keempat HAAAHHHHHHHHH Alhamdullilah
const newjenis = document.querySelectorAll("ul li");
newjenis.forEach(li => {
    li.innerHTML = '<span>Konten Baru dari JS</span>';
})