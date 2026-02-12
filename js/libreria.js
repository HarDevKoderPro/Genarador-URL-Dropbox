"use strict";

export const transformarUrlDropbox = (url) => {
  if (!url.trim()) return null;

  try {
    const objetoUrl = new URL(url);

    if (!objetoUrl.hostname.includes("dropbox.com")) {
      return null;
    }

    const partes = objetoUrl.pathname.split("/");

    const id = partes[3];
    const nombreArchivo = partes[4];
    const rlkey = objetoUrl.searchParams.get("rlkey");

    if (!id || !nombreArchivo || !rlkey) {
      return null;
    }

    return `https://dl.dropboxusercontent.com/scl/fi/${id}/${nombreArchivo}?rlkey=${rlkey}`;
  } catch {
    return null;
  }
};
