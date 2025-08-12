const form = document.getElementById("generate-form");
const qrcode = document.getElementById("display_qrcode");

const showSpinner = () => {
  document.getElementById("spinner").style.display = "block";
};

const hideSpinner = () => {
  document.getElementById("spinner").style.display = "none";
};

const generateQRCode = (text, size, correctLevel) => {
  const qrcode = new QRCode(document.getElementById("display_qrcode"), {
    text: text,
    width: size,
    height: size,
    correctLevel: correctLevel,
  });
};

const createSaveButton = (url) => {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "qrcode.png";
  anchor.id = "save-btn";
  anchor.classList =
    "bg-red-500 hover:bg-red-700 text-white font-bold py-2 rounded w-1/3 m-auto my-5";
  anchor.innerText = "Save QR Code";
  document.getElementById("save-btn-generated").appendChild(anchor);
};

const clearUI = () => {
  qrcode.innerHTML = "";
  const saveBtn = document.getElementById("save-btn");
  if (saveBtn) saveBtn.remove();
};

const onGenerateSubmit = (e) => {
  e.preventDefault();

  // Clear previous QR code and save button
  clearUI();

  const qrText = document.getElementById("qrcode_input").value;
  const qrSize = document.getElementById("size").value;
  const qrCorrectLevel = document.getElementById("correctLevel").value;
  const qrCorrectLevelMap = {
    L: QRCode.CorrectLevel.L,
    M: QRCode.CorrectLevel.M,
    Q: QRCode.CorrectLevel.Q,
    H: QRCode.CorrectLevel.H,
  };
  const qrCorrectLevelValue = qrCorrectLevelMap[qrCorrectLevel];
  console.log(qrText, qrSize, qrCorrectLevelValue);

  if (qrText === "") {
    alert("Please enter a text to generate QR code");
  } else {
    showSpinner();

    setTimeout(() => {
      hideSpinner();
      generateQRCode(qrText, qrSize, qrCorrectLevelValue);

      setTimeout(() => {
        const qrCodeURL = qrcode.querySelector("img").src;
        createSaveButton(qrCodeURL);
      }, 50);
    }, 1500);
  }
};

form.addEventListener("submit", onGenerateSubmit);
