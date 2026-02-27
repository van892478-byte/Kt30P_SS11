let danhSachSinhVien = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function laySinhVienXuatSac(ds) {
    let ketQua = [];

    for (let i = 0; i < ds.length; i++) {
        if (ds[i].score >= 8.0) {
            ketQua.push(ds[i]);
        }
    }

    return ketQua;
}

function kiemTraSinhVienYeu(ds) {
    let coYeu = false;

    for (let i = 0; i < ds.length; i++) {
        if (ds[i].score < 4.0) {
            coYeu = true;
        }
    }

    if (coYeu) {
        console.log("Có sinh viên yếu");
    } else {
        console.log("Không có sinh viên yếu");
    }
}

function taoDanhSachHienThi(ds) {
    let studentLabels = [];

    for (let i = 0; i < ds.length; i++) {
        let chuoi = "Tên: " + ds[i].name + " - Điểm: " + ds[i].score;
        studentLabels.push(chuoi);
    }

    return studentLabels;
}

console.log("Sinh viên xuất sắc:");
console.log(laySinhVienXuatSac(danhSachSinhVien));

kiemTraSinhVienYeu(danhSachSinhVien);

console.log("Danh sách hiển thị:");
console.log(taoDanhSachHienThi(danhSachSinhVien));