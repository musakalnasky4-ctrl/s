const QRCode = require("qrcode");
const crc = require("crc");
const fs = require("fs");

function generateQRISData(staticQR, amount) {
  // Remove CRC from the end
  let qrisData = staticQR.slice(0, -4);

  // Change from static to dynamic QR
  qrisData = qrisData.replace("010211", "010212");

  // Split data to insert amount
  const parts = qrisData.split("5802ID");
  const part1 = parts[0];
  const part2 = parts[1];

  // Format amount according to QRIS standard
  const formattedAmount = "54" + ("0" + amount.length).slice(-2) + amount;

  // Reconstruct the QRIS data
  const finalQRISData = part1 + formattedAmount + part2;

  // Calculate and append new CRC
  const newCRC = convertCRC16(finalQRISData);
  return finalQRISData + newCRC;
}

function convertCRC16(data) {
  return ("0000" + crc.crc16ccitt(Buffer.from(data, "utf8")).toString(16).toUpperCase()).slice(-4);
}

async function createAndSaveQRCode(data, filename) {
  try {
    const options = {
      errorCorrectionLevel: "H",
      type: "png",
      width: 250,
      height: 250,
      margin: 1,
    };
    const qrCodeImage = await QRCode.toDataURL(data, options);
    const base64Data = qrCodeImage.replace(/^data:image\/png;base64,/, "");
    fs.writeFileSync(filename, base64Data, "base64");
    console.log("QR code saved to " + filename);
  } catch (err) {
    console.error(err);
  }
}

function generateRandomFileName() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result + ".png";
}

module.exports = {
  generateQRISData,
  createAndSaveQRCode,
  generateRandomFileName,
};