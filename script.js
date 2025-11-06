let angkaRahasia = Math.floor(Math.random() * 10) + 1;
let percobaan = 3;

const input = document.getElementById("tebakan");
const tombol = document.getElementById("tombol-tebak");
const hasil = document.getElementById("hasil");
const tombolUlang = document.getElementById("ulang");

tombol.addEventListener("click", () => {
  const tebakan = parseInt(input.value);

  if (isNaN(tebakan) || tebakan < 1 || tebakan > 10) {
    hasil.textContent = "Masukkan angka antara 1 dan 10!";
    return;
  }

  percobaan--;

  if (tebakan === angkaRahasia) {
    hasil.textContent = `🎉 Selamat! Angka yang benar adalah ${angkaRahasia}.`;
    selesai();
  } else if (percobaan > 0) {
    hasil.textContent =
      tebakan < angkaRahasia
        ? `Terlalu kecil! Sisa percobaan: ${percobaan}`
        : `Terlalu besar! Sisa percobaan: ${percobaan}`;
  } else {
    hasil.textContent = `😢 Game over! Angka yang benar adalah ${angkaRahasia}.`;
    selesai();
  }

  input.value = "";
});

tombolUlang.addEventListener("click", () => {
  angkaRahasia = Math.floor(Math.random() * 10) + 1;
  percobaan = 3;
  hasil.textContent = "";
  tombolUlang.classList.add("hidden");
  tombol.disabled = false;
  input.disabled = false;
});

function selesai() {
  tombol.disabled = true;
  input.disabled = true;
  tombolUlang.classList.remove("hidden");
}
