const GP_SUBMIT_JOB_URL = "https://tecgisdev.tecna-ice.com/server/rest/services/OCENSA_REPORTE/GP_Reconstruccion_Historica/GPServer/Reconstruir%20Reportes%20Hist%C3%B3ricos/submitJob";

const form = document.getElementById("gpForm");
const submitBtn = document.getElementById("submitBtn");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const objectids = document.getElementById("objectids").value.trim();
  const correos = document.getElementById("correos").value.trim();

  if (!objectids) {
    statusEl.textContent = "Debe ingresar al menos un ID.";
    return;
  }

  submitBtn.disabled = true;
  statusEl.textContent = "Enviando...";
  resultEl.textContent = "Procesando solicitud...";

  try {
    const params = new URLSearchParams();
    params.append("f", "json");
    params.append("objectids", objectids);

    if (correos) {
      params.append("correos_adicionales", correos);
    }

    const response = await fetch(GP_SUBMIT_JOB_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params.toString()
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data?.error?.message || "Error al ejecutar el geoproceso.");
    }

    statusEl.textContent = "Job enviado correctamente.";
    resultEl.textContent = JSON.stringify(data, null, 2);

  } catch (error) {
    statusEl.textContent = "Error.";
    resultEl.textContent = JSON.stringify({
      error: error.message
    }, null, 2);
  } finally {
    submitBtn.disabled = false;
  }
});
