export class ValidationError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "ValidationError";
    this.code = code;
  }
}

export function assert(condition, message, code) {
  if (!condition) {
    throw new ValidationError(message, code);
  }
}

export function ensurePositive(value, fieldName) {
  assert(value > 0, `${fieldName} must be > 0`, "POSITIVE_REQUIRED");
}

export function ensureKelvin(value, fieldName) {
  assert(value >= 0, `${fieldName} cannot be below absolute zero`, "ABSOLUTE_ZERO");
}

export function ensureGamma(gamma) {
  assert(gamma > 1, "Specific heat ratio γ must be > 1", "INVALID_GAMMA");
}

export function ensureCompressionRatio(r) {
  assert(r > 1, "Compression ratio must be > 1", "INVALID_COMPRESSION_RATIO");
}

