const {
  generateQRISData,
  createAndSaveQRCode,
  generateRandomFileName,
} = require("./s.js");

// Contoh QRIS statis (ganti dengan QRIS statis Anda)
const staticQRIS = "00020101021126580013ID.CO.QRIS.WWW01189360091100018016830208QRIBCA01030712345670708A1B2C3D453033605802ID5913John Doe Store6010JAKARTA61051234562070708123456786304E3A1";

// Jumlah transaksi yang diinginkan
const amount = "10000";

// Hasilkan data QRIS dinamis
const dynamicQRISData = generateQRISData(staticQRIS, amount);

// Buat nama file acak
const fileName = generateRandomFileName();

// Buat dan simpan kode QR
createAndSaveQRCode(dynamicQRISData, fileName);

console.log(`QRIS Dinamis: ${dynamicQRISData}`);