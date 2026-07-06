function checkLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "admin" && pass === "123456") {
        // ซ่อนหน้า Login แสดงหน้า Welcome
        document.getElementById('loginBox').style.display = 'none';
        document.getElementById('welcomeBox').style.display = 'block';
        
        // ใส่ชื่อ-นามสกุล และเลขที่ของคุณที่นี่
        document.getElementById('studentInfo').innerText = "ชื่อ: นางสาว สุชานาถ สายละดาห์ | เลขที่: 31";
    } else {
        alert("Username หรือ Password ไม่ถูกต้อง");
    }
}