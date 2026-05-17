const inputTugas = document.getElementById("inputTugas");
const inputTanggal = document.getElementById("inputTanggal");
const btnTambah = document.getElementById("btnTambah");
const daftarTugas = document.getElementById("daftarTugas");

btnTambah.addEventListener("click", function() {

    let teksTugas = inputTugas.value;
    let tanggalTugas = inputTanggal.value;

    if(teksTugas === "" || tanggalTugas === ""){
        alert("Masukkan Data Terlebih Dahulu!");
        return;
    }

    let listbaru = document.createElement("li");
    let spanbaru = document.createElement("span");


    spanbaru.innerHTML = teksTugas + " | " + tanggalTugas;

    listbaru.appendChild(spanbaru);

    let btnStatus = document.createElement("button");
    btnStatus.innerHTML = "Progress";
    btnStatus.addEventListener("click", function(){
    if(btnStatus.innerHTML === "Progress"){
        btnStatus.innerHTML = "Done";
        spanbaru.style.textDecoration = "line-through";
    } else {
        btnStatus.innerHTML = "Progress";
        spanbaru.style.textDecoration = "none";
    }

});

    let btnEdit = document.createElement("button");
    btnEdit.innerHTML = "Edit";
    btnEdit.addEventListener("click", function(){

    let editTugas = prompt("Edit tugas :", teksTugas);

    let editTanggal = prompt("Edit tanggal :", tanggalTugas);

    if(editTugas !== null && editTugas !== "" &&
        editTanggal !== null && editTanggal !== ""){
        teksTugas = editTugas;
        tanggalTugas = editTanggal;

        spanbaru.innerHTML = teksTugas + " | " + tanggalTugas;
    }

});

    let btnHapus = document.createElement("button");

    btnHapus.innerHTML = "Hapus";
    btnHapus.classList.add("hapus");
    btnHapus.addEventListener("click", function(){
        listbaru.remove();

});

    listbaru.appendChild(btnStatus);
    listbaru.appendChild(btnEdit);
    listbaru.appendChild(btnHapus);
    daftarTugas.appendChild(listbaru);

    const warnabaru = document.querySelectorAll("li");
    warnabaru.forEach((item, index) => {
         if(index % 2 === 0){
             item.style.color = "black";
         } else {
             item.style.color = "blue";   
         }
 });

    inputTugas.value = "";
    inputTanggal.value = "";

});