document.addEventListener('DOMContentLoaded', async () => {
  const connected = await connect();
  if (!connected) return;

  const searchBtn = document.getElementById('searchBtn');
  if (!searchBtn) return;

  searchBtn.onclick = async () => {
    if (!contract) { showMessage("Connexion en cours...", true); return; }
    const id = document.getElementById('searchLotId').value.trim();
    if (!id) return;
    try {
      const infos = await contract.getLotInfos(id);
      const [idRet, dateFab, dateExp, conforme, nbReleves] = infos;
      const dateFabStr = new Date(dateFab * 1000).toLocaleDateString();
      const dateExpStr = new Date(dateExp * 1000).toLocaleDateString();
      const statusColor = conforme ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700";
      const statusIcon = conforme ? "✅ Conforme" : "⚠️ NON CONFORME (rupture)";
      const resultCard = document.getElementById('resultCard');
      resultCard.classList.remove('hidden');
      resultCard.innerHTML = `
        <div class="flex justify-between items-center flex-wrap">
          <div><i class="fas fa-box"></i> <strong class="text-lg">Lot ${idRet}</strong></div>
          <div class="px-4 py-1 rounded-full ${statusColor} font-bold">${statusIcon}</div>
        </div>
        <div class="grid grid-cols-2 gap-3 mt-4 text-sm">
          <div>📅 Fabrication : ${dateFabStr}</div>
          <div>⏳ Expiration : ${dateExpStr}</div>
          <div>🌡️ Nombre de relevés : ${nbReleves}</div>
          <div>🔒 Seuil critique : 6°C</div>
        </div>
      `;
      const [timestamps, temps, acteurs] = await contract.getHistorique(id);
      const historySection = document.getElementById('historySection');
      const historyDiv = document.getElementById('historyList');
      if (timestamps.length > 0) {
        historySection.classList.remove('hidden');
        historyDiv.innerHTML = '';
        for (let i = 0; i < timestamps.length; i++) {
          const date = new Date(timestamps[i].toNumber() * 1000).toLocaleString();
          const tempC = temps[i].toNumber().toFixed(1);
          const danger = temps[i].toNumber() > 6 ? "text-red-500 font-bold" : "text-green-600";
          historyDiv.innerHTML += `
            <div class="border-b border-gray-100 pb-2 flex justify-between items-center">
              <div><i class="far fa-clock"></i> ${date}</div>
              <div><i class="fas fa-thermometer-half"></i> <span class="${danger}">${tempC}°C</span></div>
              <div><i class="fas fa-user"></i> ${acteurs[i]}</div>
            </div>
          `;
        }
      } else {
        historySection.classList.add('hidden');
      }
    } catch (err) {
      showMessage("Lot introuvable ou erreur", true);
      document.getElementById('resultCard').classList.add('hidden');
      document.getElementById('historySection').classList.add('hidden');
    }
  };
});