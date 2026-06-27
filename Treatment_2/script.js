const form = document.getElementById('layananForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        const nama = document.getElementById('nama').value;
        const nim = document.getElementById('nim').value;
        const jenisLayanan = document.getElementById('jenisLayanan').value;
        const keterangan = document.getElementById('keterangan').value;

        const newData = { nama, nim, jenisLayanan, keterangan };

        let dataLayanan = JSON.parse(localStorage.getItem('dataLayanan')) || [];
        
        dataLayanan.push(newData);

        localStorage.setItem('dataLayanan', JSON.stringify(dataLayanan));

        alert('Data berhasil disubmit!');
        form.reset(); 
        window.location.href = 'data.html'; 
    });
}

const tableBody = document.getElementById('tableBody');

if (tableBody) {
    let dataLayanan = JSON.parse(localStorage.getItem('dataLayanan')) || [];

    if (dataLayanan.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Belum ada data yang tersimpan.</td></tr>`;
    } else {
     
        dataLayanan.forEach((data, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${data.nama}</td>
                <td>${data.nim}</td>
                <td>${data.jenisLayanan}</td>
                <td>${data.keterangan}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}