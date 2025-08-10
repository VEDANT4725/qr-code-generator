

let qrCode;

function generateQR() {
    let text = document.getElementById("text").value;
    if (text.trim() === "") {
        alert("Please enter text or URL");
        return;
    }
    document.getElementById("qrcode").innerHTML = "";
    qrCode = new QRCode(document.getElementById("qrcode"), {
        text: text,
        width: 200,
        height: 200
    });
}

function downloadQR() {
    if (!qrCode) {
        alert("Generate a QR Code first!");
        return;
    }
    let img = document.querySelector("#qrcode img");
    if (!img) {
        let canvas = document.querySelector("#qrcode canvas");
        img = document.createElement("img");
        img.src = canvas.toDataURL("image/png");
    }
    let link = document.createElement("a");
    link.href = img.src;
    link.download = "qrcode.png";
    link.click();
}
