"use strict";
import { transformarUrlDropbox } from "./libreria.js";

const getEl = (id) => document.getElementById(id);
const txtUrl = getEl("txtUrl");
const btnGenerar = getEl("btnGenerar");

btnGenerar.addEventListener("click", async () => {
  txtUrl.focus();
  const urlOriginal = txtUrl.value;
  const urlTransformada = transformarUrlDropbox(urlOriginal);

  if (!urlTransformada) {
    alert("URL inválida o formato incorrecto");
    txtUrl.value = "";
    return;
  }

  try {
    await navigator.clipboard.writeText(urlTransformada);
    txtUrl.value = "";
    alert("URL generada y copiada al portapapeles");
  } catch (error) {
    alert("No se pudo copiar al portapapeles");
  }
});

// Asigno tecla enter al botón de generar
txtUrl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    btnGenerar.click();
  }
});
