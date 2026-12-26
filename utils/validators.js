const NAME_REGEX = /^[A-Za-z\s'.,-]+$/;
const PHONE_REGEX = /^[0-9]{10,15}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName(value, label = 'Nama') {
  if (typeof value !== 'string' || !value.trim()) {
    return `${label} wajib diisi`;
  }
  const trimmed = value.trim();
  if (trimmed.length < 2 || trimmed.length > 100) {
    return `${label} harus terdiri dari 2–100 karakter`;
  }
  if (!NAME_REGEX.test(trimmed)) {
    return `${label} hanya boleh berisi huruf dan spasi`;
  }
  return null;
}

function validatePhone(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return 'Nomor telepon wajib diisi';
  }
  const trimmed = value.trim();
  if (!PHONE_REGEX.test(trimmed)) {
    return 'Nomor telepon harus berupa angka saja (10–15 digit)';
  }
  return null;
}

function validateEmail(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return 'Email wajib diisi';
  }
  if (!EMAIL_REGEX.test(value.trim())) {
    return 'Format email tidak valid';
  }
  return null;
}

function validatePrice(value, label = 'Harga', minPrice = 1000) {
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return `${label} wajib diisi`;
  }
  const num = Number(value);
  if (Number.isNaN(num) || !Number.isInteger(num)) {
    return `${label} harus berupa angka bulat yang valid`;
  }
  if (num < minPrice) {
    return `${label} tidak boleh 0 atau di bawah Rp ${minPrice.toLocaleString('id-ID')}`;
  }
  return null;
}

function validateMeasurement(value, label = 'Ukuran') {
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return `${label} wajib diisi`;
  }
  const num = Number(value);
  if (Number.isNaN(num) || num <= 0) {
    return `${label} harus berupa angka lebih dari 0`;
  }
  return null;
}

function validateUrl(value, label = 'URL gambar') {
  if (!value) return null; // opsional
  try {
    const parsed = new URL(String(value).trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return `${label} harus diawali http:// atau https://`;
    }
    return null;
  } catch {
    return `Format ${label} tidak valid`;
  }
}

module.exports = {
  validateName,
  validatePhone,
  validateEmail,
  validatePrice,
  validateMeasurement,
  validateUrl
};