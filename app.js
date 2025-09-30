class Sepeda {
  constructor(penyewa, model, harga){
    this.penyewa = penyewa;
    this.model = model;
    this.harga = harga;
    this.status = "tersedia";
  }
}

class Rental {
  constructor(){
    this.daftar = [];
  }

  tambah(penyewa, model, harga){
    this.daftar.push(new Sepeda(penyewa, model, harga));
    this.tampil();
  }

  hapus(index){
    this.daftar.splice(index, 1);
    this.tampil();
  }

  tampil(){
    const ul = document.getElementById("listsepeda");
    ul.innerHTML = "";
    this.daftar.forEach((s,i)=>{
      ul.insertAdjacentHTML('beforeend',
        `<li>${s.penyewa} - ${s.model} - Rp${s.harga}/jam - ${s.status} 
            <button data-i="${i}" class="hapusBtn">hapus</button> 
        </li>`
      );
    });
    document.querySelectorAll('.hapusBtn').forEach(b => {
      b.onclick = () => this.hapus(Number(b.dataset.i));
    });
  }
}

const rental = new Rental();

document.getElementById('btnTambah').addEventListener('click', () => {
  const penyewa = document.getElementById('penyewa').value.trim();
  const model = document.getElementById('model').value.trim();
  const harga = document.getElementById('harga').value.trim();

  if(!penyewa) return alert('isi nama penyewa');
  if(!model || !harga) return alert('isi model dan harga');

  rental.tambah(penyewa, model, harga);

  // reset form
  document.getElementById('penyewa').value = '';
  document.getElementById('model').value = '';
  document.getElementById('harga').value = '';
});
