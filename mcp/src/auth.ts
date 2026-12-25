const encoder = new TextEncoder();

export async function hasValidBearerToken(request: Request, expected: string): Promise<boolean> {
  const provided = /^Bearer +(\S+)$/i.exec(request.headers.get("Authorization") ?? "")?.[1];
  if (provided === undefined) {
    return false;
  }
  // timingSafeEqual needs equal lengths. Hashing first avoids leaking the length of the expected token.
  const [providedHash, expectedHash] = await Promise.all([sha256(provided), sha256(expected)]);
  return crypto.subtle.timingSafeEqual(providedHash, expectedHash);
}

function sha256(value: string): Promise<ArrayBuffer> {
  return crypto.subtle.digest("SHA-256", encoder.encode(value));
}
