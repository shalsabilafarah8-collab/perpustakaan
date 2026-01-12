let dataBuku = [
  {kode:"BK001", judul:"Bumi", penulis:"Tere Liye", stok:80},
  {kode:"BK002", judul:"Hujan", penulis:"Tere Liye", stok:70},
  {kode:"BK003", judul:"Garis Waktu", penulis:"Fiersa Besari", stok:60},
  {kode:"BK004", judul:"Janji", penulis:"Tere Liye", stok:65},
  {kode:"BK005", judul:"It Ends With Us", penulis:"Colleen Hoover", stok:90},
  {kode:"BK006",judul:"Jaringan Komputer",penulis:"Forouzan",stokAwal:70,stok:70,peminjam:""},
  {kode:"BK007",judul:"Rekayasa Perangkat Lunak",penulis:"Pressman",stokAwal:95,stok:95,peminjam:""},
  {kode:"BK008",judul:"Artificial Intelligence",penulis:"Russell & Norvig",stokAwal:88,stok:88,peminjam:""},
  {kode:"BK009",judul:"Machine Learning",penulis:"Tom Mitchell",stokAwal:65,stok:65,peminjam:""},
  {kode:"BK010",judul:"Data Mining",penulis:"Han & Kamber",stokAwal:78,stok:78,peminjam:""},

  {kode:"BK011",judul:"Laskar Pelangi",penulis:"Andrea Hirata",stokAwal:100,stok:100,peminjam:""},
  {kode:"BK012",judul:"Bumi",penulis:"Tere Liye",stokAwal:120,stok:120,peminjam:""},
  {kode:"BK013",judul:"Hujan",penulis:"Tere Liye",stokAwal:90,stok:90,peminjam:""},
  {kode:"BK014",judul:"Dilan 1990",penulis:"Pidi Baiq",stokAwal:85,stok:85,peminjam:""},
  {kode:"BK015",judul:"Ayat-Ayat Cinta",penulis:"Habiburrahman",stokAwal:70,stok:70,peminjam:""},
  {kode:"BK016",judul:"Negeri 5 Menara",penulis:"Ahmad Fuadi",stokAwal:80,stok:80,peminjam:""},
  {kode:"BK017",judul:"Perahu Kertas",penulis:"Dewi Lestari",stokAwal:95,stok:95,peminjam:""},
  {kode:"BK018",judul:"Pulang",penulis:"Tere Liye",stokAwal:110,stok:110,peminjam:""},
  {kode:"BK019",judul:"Garis Waktu",penulis:"Fiersa Besari",stokAwal:60,stok:60,peminjam:""},
  {kode:"BK020",judul:"Atomic Habits",penulis:"James Clear",stokAwal:90,stok:90,peminjam:""},

  {kode:"BK021",judul:"Rich Dad Poor Dad",penulis:"Robert Kiyosaki",stokAwal:100,stok:100,peminjam:""},
  {kode:"BK022",judul:"The Psychology of Money",penulis:"Morgan Housel",stokAwal:85,stok:85,peminjam:""},
  {kode:"BK023",judul:"Think and Grow Rich",penulis:"Napoleon Hill",stokAwal:70,stok:70,peminjam:""},
  {kode:"BK024",judul:"Mindset",penulis:"Carol Dweck",stokAwal:65,stok:65,peminjam:""},
  {kode:"BK025",judul:"Deep Work",penulis:"Cal Newport",stokAwal:55,stok:55,peminjam:""},
  {kode:"BK026",judul:"Ikigai",penulis:"Hector Garcia",stokAwal:80,stok:80,peminjam:""},
  {kode:"BK027",judul:"Start With Why",penulis:"Simon Sinek",stokAwal:75,stok:75,peminjam:""},
  {kode:"BK028",judul:"The Alchemist",penulis:"Paulo Coelho",stokAwal:95,stok:95,peminjam:""},
  {kode:"BK029",judul:"How to Win Friends",penulis:"Dale Carnegie",stokAwal:90,stok:90,peminjam:""},
  {kode:"BK030",judul:"Sapiens",penulis:"Yuval Noah Harari",stokAwal:85,stok:85,peminjam:""},

  {kode:"BK031",judul:"Fisika Dasar",penulis:"Halliday",stokAwal:70,stok:70,peminjam:""},
  {kode:"BK032",judul:"Matematika Diskrit",penulis:"Kenneth Rosen",stokAwal:85,stok:85,peminjam:""},
  {kode:"BK033",judul:"Kalkulus",penulis:"Stewart",stokAwal:90,stok:90,peminjam:""},
  {kode:"BK034",judul:"Statistika",penulis:"Walpole",stokAwal:60,stok:60,peminjam:""},
  {kode:"BK035",judul:"Aljabar Linear",penulis:"Anton",stokAwal:75,stok:75,peminjam:""},
  {kode:"BK036",judul:"Kimia Dasar",penulis:"Chang",stokAwal:65,stok:65,peminjam:""},
  {kode:"BK037",judul:"Biologi Umum",penulis:"Campbell",stokAwal:80,stok:80,peminjam:""},
  {kode:"BK038",judul:"Ekonomi Mikro",penulis:"Mankiw",stokAwal:55,stok:55,peminjam:""},
  {kode:"BK039",judul:"Akuntansi Dasar",penulis:"Warren",stokAwal:70,stok:70,peminjam:""},
  {kode:"BK040",judul:"Manajemen",penulis:"Robbins",stokAwal:85,stok:85,peminjam:""},

   {kode:"BK041",judul:"Sejarah Indonesia",penulis:"Kartodirdjo",stokAwal:90,stok:90,peminjam:""},
  {kode:"BK042",judul:"Sosiologi",penulis:"Soerjono Soekanto",stokAwal:65,stok:65,peminjam:""},
  {kode:"BK043",judul:"Ilmu Politik",penulis:"Miriam Budiardjo",stokAwal:70,stok:70,peminjam:""},
  {kode:"BK044",judul:"Psikologi Umum",penulis:"Atkinson",stokAwal:60,stok:60,peminjam:""},
  {kode:"BK045",judul:"Hukum Perdata",penulis:"Subekti",stokAwal:75,stok:75,peminjam:""},
  {kode:"BK046",judul:"Bahasa Indonesia",penulis:"Gorys Keraf",stokAwal:80,stok:80,peminjam:""},
  {kode:"BK047",judul:"Bahasa Inggris",penulis:"Azar",stokAwal:95,stok:95,peminjam:""},
  {kode:"BK048",judul:"Metodologi Penelitian",penulis:"Sugiyono",stokAwal:100,stok:100,peminjam:""},
  {kode:"BK049",judul:"Kewirausahaan",penulis:"Suryana",stokAwal:85,stok:85,peminjam:""},
  {kode:"BK050",judul:"Etika Profesi",penulis:"Bertens",stokAwal:60,stok:60,peminjam:""}
];

let riwayat = [];
let dipinjam = 0;

function kodeBaru(){
  return "BK" + String(dataBuku.length + 1).padStart(3,"0");
}

function tambahBuku(){
  let j = judul.value;
  let p = penulis.value;
  let s = parseInt(stok.value);

  if(!j || !p || s < 50){
    alert("Stok minimal 50!");
    return;
  }

  dataBuku.push({kode:kodeBaru(), judul:j, penulis:p, stok:s});
  judul.value = penulis.value = stok.value = "";
  render();
}

function pinjam(i){
  let nama = peminjam.value;
  if(!nama || dataBuku[i].stok <= 0){
    alert("Data tidak valid!");
    return;
  }

  dataBuku[i].stok--;
  dipinjam++;

  riwayat.push({
    kode: dataBuku[i].kode,
    judul: dataBuku[i].judul,
    nama: nama,
    tanggal: new Date().toLocaleString()
  });

  peminjam.value = "";
  render();
}

function kembali(i){
  dataBuku[i].stok++;
  dipinjam--;
  render();
}

function render(){
  let tb = "";
  let tr = "";
  let totalStok = 0;

  dataBuku.forEach((b,i)=>{
    totalStok += b.stok;
    tb += `
      <tr>
        <td>${i+1}</td>
        <td>${b.kode}</td>
        <td>${b.judul}</td>
        <td>${b.penulis}</td>
        <td>${b.stok}</td>
        <td>${b.stok > 0 ? "Tersedia" : "Habis"}</td>
        <td>
          <button onclick="pinjam(${i})">Pinjam</button>
          <button onclick="kembali(${i})">Kembali</button>
        </td>
      </tr>
    `;
  });

  riwayat.forEach((r,i)=>{
    tr += `
      <tr>
        <td>${i+1}</td>
        <td>${r.kode}</td>
        <td>${r.judul}</td>
        <td>${r.nama}</td>
        <td>${r.tanggal}</td>
      </tr>
    `;
  });

  tabelBuku.innerHTML = tb;
  tabelRiwayat.innerHTML = tr;

  totalJudul.innerText = dataBuku.length;
  totalEksemplar.innerText = totalStok + dipinjam;
  sisaStok.innerText = totalStok;
  totalDipinjam.innerText = dipinjam;
}

function exportBuku(){
  let csv = "Kode,Judul,Penulis,Stok\n";
  dataBuku.forEach(b=>{
    csv += `${b.kode},${b.judul},${b.penulis},${b.stok}\n`;
  });
  download(csv,"data_buku.csv");
}

function exportRiwayat(){
  let csv = "Kode,Judul,Peminjam,Tanggal\n";
  riwayat.forEach(r=>{
    csv += `${r.kode},${r.judul},${r.nama},${r.tanggal}\n`;
  });
  download(csv,"riwayat_peminjaman.csv");
}

function download(csv,nama){
  let blob = new Blob([csv],{type:"text/csv"});
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nama;
  a.click();
}

render();
