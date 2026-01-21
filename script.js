/* ==============================
   TradiCore – Global Config
================================ */

const TRADICORE = {
  name: "TradiCore",
  phone: "+8801538146696",
  email: "tradicorebd@gmail.com",
  address:
    "7-F1, 6th floor, Dilara Tower, 77, C R Dutta Road, Hatirpool, Dhaka-1205, Bangladesh",
  orgCode: "TRADICORE-BD"
};

/* ==============================
   vCard Generator (QR Code)
================================ */
function vCard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${TRADICORE.name}`,
    `ORG:${TRADICORE.name}`,
    `TEL;TYPE=CELL:${TRADICORE.phone}`,
    `EMAIL:${TRADICORE.email}`,
    `ADR;TYPE=WORK:;;${TRADICORE.address};;;;`,
    "END:VCARD"
  ].join("\n");
}

/* ==============================
   QR Code Generator
================================ */
function makeQR(elementId, text) {
  const canvas = document.getElementById(elementId);
  if (!canvas || !window.QRCode) return;

  QRCode.toCanvas(canvas, text, {
    width: canvas.width || 180,
    margin: 1,
    errorCorrectionLevel: "M"
  });
}

/* ==============================
   Barcode Generator
================================ */
function makeBarcode(elementId, text) {
  const element = document.getElementById(elementId);
  if (!element || !window.JsBarcode) return;

  JsBarcode(element, text, {
    format: "CODE128",
    displayValue: false,
    margin: 0,
    height: 52
  });
}

/* ==============================
   Mobile Navigation Toggle
================================ */
(function navigationToggle() {
  const button = document.querySelector(".nav-btn");
  const menu = document.getElementById("menu");

  if (!button || !menu) return;

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
})();

/* ==============================
   Footer Year Auto Update
================================ */
const yearSpan = document.getElementById("yr");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ==============================
   Initialize Codes
================================ */
const contactVCard = vCard();
makeQR("qrA", contactVCard);
makeQR("qrB", contactVCard);
makeBarcode("barcode", TRADICORE.orgCode);
