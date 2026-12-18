const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const moduleData = {
  "Administrasi Umum": {desc:"Pengelolaan administrasi umum dan tata naskah dinas.",stats:[["Dokumen aktif","126"],["Menunggu verifikasi","8"],["Arsip tahun ini","54"]],cols:["Kategori","Nama Dokumen","Tanggal","PIC","Status"],rows:[["SK","SK Tim Manajemen Puskesmas","10/11/2025","Kepala TU","Lengkap"],["SOP","SOP Pengelolaan Surat","08/11/2025","Admin TU","Lengkap"],["Kebijakan","Kebijakan Pelayanan","05/11/2025","Kepala Puskesmas","Proses"]]},
  "Surat Menyurat": {desc:"Pencatatan surat masuk, surat keluar, disposisi, dan penomoran otomatis.",stats:[["Surat keluar","248"],["Surat masuk","86"],["Menunggu proses","3"]],cols:["Nomor Surat","Tanggal","Tujuan","Perihal","Status"],rows:[["SK.0001/PKM/XI/2025","10/11/2025","Dinas Kesehatan","Permohonan Data Program Kesehatan","Terkirim"],["SK.0002/PKM/XI/2025","08/11/2025","Lintas Sektor","Undangan Lokmin Triwulan IV","Terkirim"],["SK.0003/PKM/XI/2025","06/11/2025","Bagian Umum","Permintaan Barang K3","Diproses"]]},
  "Notulensi & Rapat": {desc:"Dokumentasi rapat, Lokakarya Mini, daftar hadir, keputusan, dan rencana tindak lanjut.",stats:[["Notulensi tahun ini","4"],["RTL berjalan","7"],["RTL selesai","18"]],cols:["Tanggal","Jenis Rapat","Topik","Peserta","Status"],rows:[["06/11/2025","Lokmin Tribulanan","Evaluasi Kinerja Triwulan III","42","Lengkap"],["01/08/2025","Lokmin Tribulanan","Peningkatan Cakupan Imunisasi","38","Lengkap"],["30/05/2025","Rapat Mutu","Persiapan Akreditasi","35","Proses"]]},
  "Akreditasi": {desc:"Checklist elemen penilaian, bukti dukung, PIC, dan pemantauan pemenuhan standar.",stats:[["Pemenuhan keseluruhan","92.5%"],["Dokumen lengkap","185"],["Perlu perbaikan","15"]],cols:["Standar","Elemen Penilaian","PIC","Bukti Dukung","Status"],rows:[["Manajemen","Perencanaan Puskesmas","Kepala TU","12 dokumen","Lengkap"],["UKM","Pengelolaan program UKM","PJ UKM","18 dokumen","Lengkap"],["UKP","Pelayanan klinis","PJ UKP","15 dokumen","Proses"],["Mutu","Peningkatan mutu","Tim Mutu","9 dokumen","Proses"]]},
  "Kepegawaian": {desc:"Data pegawai, jabatan, dokumen kepegawaian, pelatihan, dan masa berlaku izin.",stats:[["Jumlah pegawai","68"],["Dokumen perlu update","5"],["Pelatihan tahun ini","12"]],cols:["Nama Pegawai","Jabatan","Unit","Dokumen","Status"],rows:[["Daniel","Petugas Tata Usaha","Tata Usaha","SK & uraian tugas","Lengkap"],["Petugas A","Tenaga Kesehatan","Poli Umum","STR / SIP","Lengkap"],["Petugas B","Tenaga Kesehatan","Laboratorium","STR / SIP","Proses"]]},
  "Kinerja & Program": {desc:"Perencanaan kegiatan, target indikator, agenda, dan monitoring capaian program.",stats:[["Program dipantau","12"],["Kegiatan bulan ini","24"],["Target tercapai","86%"]],cols:["Program","Kegiatan","Target","Capaian","Status"],rows:[["Kesorga","Pembinaan kebugaran","100 orang","85 orang","Proses"],["K3","Pembinaan Pos UKK","5 Pos UKK","4 Pos UKK","Proses"],["PTM","Skrining faktor risiko","200 orang","210 orang","Lengkap"]]},
  "Keuangan": {desc:"Monitoring perencanaan, realisasi, dan dokumen pertanggungjawaban anggaran.",stats:[["Pagu terpantau","Rp 0"],["Dokumen kegiatan","24"],["Perlu verifikasi","2"]],cols:["Kegiatan","Sumber Dana","Periode","Dokumen","Status"],rows:[["Pembinaan Pos UKK","BOK","2025","RAB & laporan","Proses"],["Operasional Puskesmas","BLUD","2025","Realisasi","Lengkap"]]},
  "Aset & BMN": {desc:"Inventarisasi barang, lokasi, kondisi, pemeliharaan, dan kalibrasi.",stats:[["Aset tercatat","342"],["Kondisi baik","318"],["Perlu tindak lanjut","24"]],cols:["Kode Barang","Nama Aset","Lokasi","Kondisi","Status"],rows:[["INV-001","Komputer loket","Pendaftaran","Baik","Lengkap"],["INV-002","Tensimeter","Poli Umum","Baik","Lengkap"],["INV-003","Printer","Tata Usaha","Rusak ringan","Proses"]]},
  "Kearsipan Digital": {desc:"Penyimpanan arsip digital yang terstruktur dan mudah ditelusuri.",stats:[["Total arsip","526"],["Arsip tahun ini","84"],["Kategori","9"]],cols:["Kode Arsip","Kategori","Nama Dokumen","Tanggal","Status"],rows:[["ARS-001","SK","SK Tim Mutu","10/11/2025","Lengkap"],["ARS-002","SOP","SOP Peregangan","08/11/2025","Lengkap"],["ARS-003","Laporan","Laporan Lokmin","06/11/2025","Proses"]]},
  "Pelaporan": {desc:"Rekapitulasi dan ekspor laporan manajemen secara berkala.",stats:[["Laporan tersedia","18"],["Menunggu review","2"],["Periode aktif","2025"]],cols:["Nama Laporan","Periode","Pembuat","Tanggal","Status"],rows:[["Rekap Surat Keluar","November 2025","Tata Usaha","10/11/2025","Lengkap"],["Laporan Lokmin","Triwulan III","Tim Manajemen","06/11/2025","Lengkap"],["Monitoring Akreditasi","November 2025","Tim Mutu","05/11/2025","Proses"]]},
  "Pengaturan": {desc:"Pengaturan profil fasilitas, pengguna, hak akses, dan konfigurasi aplikasi.",stats:[["Pengguna aktif","12"],["Peran pengguna","6"],["Status sistem","Aktif"]],cols:["Nama Pengguna","Peran","Modul Akses","Terakhir Aktif","Status"],rows:[["Daniel","Admin TU","Administrasi, Surat, Arsip","Hari ini","Lengkap"],["Kepala Puskesmas","Pimpinan","Seluruh modul","Hari ini","Lengkap"],["Tim Mutu","Pengelola Mutu","Akreditasi, Mutu","Kemarin","Lengkap"]]}
};
let currentModule = "Dashboard";
let letters = moduleData["Surat Menyurat"].rows.map(r=>[...r]);
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function goPage(name){
  currentModule=name;
  $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
  if(name==="Dashboard"){$("#dashboardPage").classList.remove("hidden");$("#modulePage").classList.add("hidden");return}
  $("#dashboardPage").classList.add("hidden");$("#modulePage").classList.remove("hidden");
  const d=moduleData[name]||moduleData["Administrasi Umum"];
  $("#moduleTitle").textContent=name;$("#crumb").textContent=name.toUpperCase();$("#moduleDescription").textContent=d.desc;$("#tableHeading").textContent="Daftar "+name;
  $("#moduleSummary").innerHTML=d.stats.map(x=>`<div class="summary-box"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
  $("#moduleThead").innerHTML="<tr>"+d.cols.map(c=>`<th>${c}</th>`).join("")+"</tr>";
  renderRows(d.rows);
  $("#moduleSearch").value="";$("#moduleFilter").value="";
  $("#moduleAction").textContent=name==="Surat Menyurat"?"＋ Buat Surat Keluar":name==="Notulensi & Rapat"?"＋ Buat Notulensi":"＋ Tambah Data";
}
function renderRows(rows){
  $("#moduleTbody").innerHTML=rows.map(r=>`<tr>${r.map((v,i)=>`<td>${i===r.length-1?`<span class="status ${/Lengkap|Terkirim/.test(v)?"sent":"process"}">${v}</span>`:v}</td>`).join("")}</tr>`).join("");
}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>goPage(b.dataset.page)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#notificationBtn").addEventListener("click",()=>toast("Anda memiliki 3 notifikasi: 2 RTL dan 1 surat menunggu proses."));
$("#logoutBtn").addEventListener("click",()=>toast("Demo: proses keluar belum dihubungkan ke sistem autentikasi."));
$("#innovationBtn").addEventListener("click",()=>toast("Terima kasih telah mendukung inovasi tata kelola Puskesmas."));
function openModal(type){
  const isLetter=type==="surat";
  $("#modalTitle").textContent=isLetter?"Buat Surat Keluar":"Buat Notulensi Lokmin";
  const fields=isLetter?[
    ["Tanggal Surat","date","tanggal",true],["Tujuan Surat","text","tujuan",true],["Perihal","text","perihal",true],["Jenis Surat","select","jenis",true,["Undangan","Permohonan","Pemberitahuan","Keterangan","Lainnya"]],["Isi/Ringkasan Surat","textarea","isi",false]
  ]:[
    ["Tanggal Rapat","date","tanggal",true],["Jenis Rapat","select","jenis",true,["Lokmin Bulanan","Lokmin Tribulanan","Rapat Internal","Rapat Tinjauan Manajemen","Rapat Lintas Sektor"]],["Topik/Agenda","text","topik",true],["Pimpinan Rapat","text","pimpinan",true],["Jumlah Peserta","number","peserta",true],["Hasil Pembahasan dan RTL","textarea","rtl",false]
  ];
  $("#modalFields").innerHTML=fields.map(f=>`<div class="form-field ${f[1]==="textarea"?"full":""}"><label>${f[0]}${f[3]?" *":""}</label>${f[1]==="select"?`<select name="${f[2]}" ${f[3]?"required":""}>${f[4].map(v=>`<option>${v}</option>`).join("")}</select>`:f[1]==="textarea"?`<textarea name="${f[2]}" placeholder="Tuliskan ringkasan..."></textarea>`:`<input name="${f[2]}" type="${f[1]}" ${f[3]?"required":""} ${f[2]==="tanggal"?`value="${new Date().toISOString().slice(0,10)}"`:""}>`}</div>`).join("");
  $("#entryForm").dataset.type=type;$("#modalBackdrop").classList.remove("hidden");
}
function closeModal(){$("#modalBackdrop").classList.add("hidden")}
$$('[data-action="surat"]').forEach(b=>b.addEventListener("click",()=>openModal("surat")));
$$('[data-action="notulensi"]').forEach(b=>b.addEventListener("click",()=>openModal("notulensi")));
$("#moduleAction").addEventListener("click",()=>openModal(currentModule==="Surat Menyurat"?"surat":currentModule==="Notulensi & Rapat"?"notulensi":"surat"));
$("#closeModal").addEventListener("click",closeModal);$("#cancelModal").addEventListener("click",closeModal);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
$("#entryForm").addEventListener("submit",e=>{
  e.preventDefault();const type=e.currentTarget.dataset.type;const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  if(type==="surat"){
    const n=String(letters.length+1).padStart(4,"0");const d=new Date(data.tanggal+"T00:00:00");const m=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][d.getMonth()];
    const no=`SK.${n}/PKM/${m}/${d.getFullYear()}`;letters.unshift([no,data.tanggal,data.tujuan,data.perihal,"Diproses"]);
    moduleData["Surat Menyurat"].rows=letters;
    $("#letterRows").insertAdjacentHTML("afterbegin",`<tr><td>${no}</td><td>${d.toLocaleDateString("id-ID")}</td><td>${data.perihal}</td><td><span class="status process">Diproses</span></td></tr>`);
    toast("Surat berhasil dicatat dengan nomor "+no);
    if(currentModule==="Surat Menyurat")goPage("Surat Menyurat");
  }else{toast("Notulensi berhasil dicatat. Lengkapi dan verifikasi RTL sebelum disahkan.");}
  closeModal();e.currentTarget.reset();
});
$("#moduleSearch").addEventListener("input",filterModule);$("#moduleFilter").addEventListener("change",filterModule);
function filterModule(){const q=$("#moduleSearch").value.toLowerCase(),f=$("#moduleFilter").value;$$("tr",$("#moduleTbody")).forEach(tr=>{const txt=tr.textContent.toLowerCase();tr.style.display=txt.includes(q)&&(!f||txt.includes(f))?"":"none"})}
$("#exportBtn").addEventListener("click",()=>{
  const rows=[...$("#moduleThead tr"),...$("#moduleTbody tr")].map(tr=>[...tr.children].map(td=>'"'+td.textContent.trim().replaceAll('"','""')+'"').join(","));
  const blob=new Blob(["\ufeff"+rows.join("\n")],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=currentModule.toLowerCase().replaceAll(" ","-")+".csv";a.click();URL.revokeObjectURL(a.href);toast("File CSV berhasil disiapkan.");
});
function updateClock(){const d=new Date();$("#currentDate").textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(d);$("#currentTime").textContent=new Intl.DateTimeFormat("id-ID",{hour:"2-digit",minute:"2-digit",hour12:false}).format(d)+" WIB"}
updateClock();setInterval(updateClock,60000);