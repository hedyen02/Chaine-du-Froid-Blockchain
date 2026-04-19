document.addEventListener('DOMContentLoaded', async () => {
  const connected = await connect();
  if (!connected) return;

  const addBtn = document.getElementById('addReleveBtn');
  if (!addBtn) return;

  addBtn.onclick = async () => {
    const id = document.getElementById('releveLotId').value.trim();
    const temp = parseFloat(document.getElementById('releveTemp').value);
    const acteur = document.getElementById('releveActeur').value;

    if (!id || isNaN(temp)) {
      showMessage("ID et température requis", true);
      return;
    }

    const tempDec = Math.floor(temp);
    try {
      const tx = await contract.ajouterReleve(id, tempDec, acteur);
      await tx.wait();
      showMessage(`🌡️ Relevé ${temp}°C ajouté pour ${id}`);
      document.getElementById('releveLotId').value = '';
      document.getElementById('releveTemp').value = '';
    } catch (err) {
      showMessage("Erreur : " + (err.reason || err.message), true);
    }
  };
});