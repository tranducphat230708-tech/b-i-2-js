let chieuCao = Number(prompt("Nhập chiều cao của bạn (đơn vị mét, ví dụ: 1.75):"));
let canNang = Number(prompt("Nhập cân nặng của bạn (đơn vị kg, ví dụ: 65):"));

let bmi = canNang / (chieuCao * chieuCao);
let phanLoai = "";

if (bmi < 16) {
    phanLoai = "Gầy độ III";
} else if (bmi < 17) {
    phanLoai = "Gầy độ II";
} else if (bmi < 18.5) {
    phanLoai = "Gầy độ I";
} else if (bmi < 25) {
    phanLoai = "Bình thường";
} else if (bmi < 30) {
    phanLoai = "Thừa cân";
} else if (bmi < 35) {
    phanLoai = "Béo phì độ I";
} else if (bmi < 40) {
    phanLoai = "Béo phì độ II";
} else {
    phanLoai = "Béo phì độ III";
}

alert("Chỉ số BMI của bạn là: " + bmi.toFixed(2) + "\nPhân loại: " + phanLoai);

document.getElementById("ketQua").innerHTML = 
    "<p>Chỉ số BMI: <b>" + bmi.toFixed(2) + "</b></p>" +
    "<p>Tình trạng: <b>" + phanLoai + "</b></p>";