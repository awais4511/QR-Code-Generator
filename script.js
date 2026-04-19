function generateQR() {
    let input = document.querySelector("input").value;
    let qrCodeDiv = document.getElementById("qrCode");


    qrCodeDiv.innerHTML = "";

    if (input.trim() !== "") {
        new QRCode(qrCodeDiv, {
            text: input,
            width: 200,
            height: 200
        });
    } else {
        alert("Please enter text or URL!");
    }
}
