document.addEventListener('DOMContentLoaded', async () => {
  const connected = await connect();
  if (!connected) return;

  const createBtn = document.getElementById('createLotBtn');
  if (!createBtn) return;

  createBtn.onclick = async () => {
    const id = document.getElementById('lotId').value.trim();
    const fab = document.getElementById('fabDate').value;
    const exp = document.getElementById('expDate').value;
    const temp = parseFloat(document.getElementById('tempInit').value);

    if (!id || !fab || !exp || isNaN(temp)) {
      showMessage("Tous les champs sont requis", true);
      return;
    }

    const dateFab = Math.floor(new Date(fab).getTime() / 1000);
    const dateExp = Math.floor(new Date(exp).getTime() / 1000);
    const tempDec = Math.floor(temp);

    try {
      const tx = await contract.creerLot(id, dateFab, dateExp, tempDec);
      await tx.wait();
      showMessage(`🎉 Lot ${id} créé avec succès !`);
      document.getElementById('lotId').value = '';
      document.getElementById('tempInit').value = '';
    } catch (err) {
      showMessage("Erreur : " + (err.reason || err.message), true);
    }
  };
});