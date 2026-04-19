// Configuration
let contract;
let signer;

// Éléments DOM
// Valeurs fixes (les vôtres)

const PRIVATE_KEY = "0xc4a190cf51d57446333c83c569bcd6b3f801cd703829243df707595c6fbde621";
const CONTRACT_ADDRESS = "0xF1C86626182B1281E0F8805202Cb3238F1362222";
// Éléments DOM (si vous voulez garder un statut)

const walletStatus = document.getElementById('walletStatus');
const toast = document.getElementById('toast');

// ABI complet du contrat (identique à votre version)
const abi = [
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "string", "name": "id", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "temperature", "type": "uint256" }
    ],
    "name": "AlerteThermique",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "string", "name": "id", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "dateFab", "type": "uint256" },
      { "indexed": false, "internalType": "uint256", "name": "dateExp", "type": "uint256" }
    ],
    "name": "LotCree",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": false, "internalType": "string", "name": "id", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "temperature", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "acteur", "type": "string" },
      { "indexed": false, "internalType": "bool", "name": "conforme", "type": "bool" }
    ],
    "name": "ReleveAjoute",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "SEUIL_CRITIQUE",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "name": "allLotIds",
    "outputs": [{ "internalType": "string", "name": "", "type": "string" }],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [{ "internalType": "string", "name": "", "type": "string" }],
    "name": "lots",
    "outputs": [
      { "internalType": "string", "name": "id", "type": "string" },
      { "internalType": "uint256", "name": "dateFabrication", "type": "uint256" },
      { "internalType": "uint256", "name": "dateExpiration", "type": "uint256" },
      { "internalType": "bool", "name": "conforme", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_id", "type": "string" },
      { "internalType": "uint256", "name": "_dateFabrication", "type": "uint256" },
      { "internalType": "uint256", "name": "_dateExpiration", "type": "uint256" },
      { "internalType": "uint256", "name": "_temperatureInitiale", "type": "uint256" }
    ],
    "name": "creerLot",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_id", "type": "string" },
      { "internalType": "uint256", "name": "_temperature", "type": "uint256" },
      { "internalType": "string", "name": "_acteur", "type": "string" }
    ],
    "name": "ajouterReleve",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "string", "name": "_id", "type": "string" }],
    "name": "getLotInfos",
    "outputs": [
      { "internalType": "string", "name": "id", "type": "string" },
      { "internalType": "uint256", "name": "dateFab", "type": "uint256" },
      { "internalType": "uint256", "name": "dateExp", "type": "uint256" },
      { "internalType": "bool", "name": "conforme", "type": "bool" },
      { "internalType": "uint256", "name": "nbReleves", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [{ "internalType": "string", "name": "_id", "type": "string" }],
    "name": "getHistorique",
    "outputs": [
      { "internalType": "uint256[]", "name": "timestamps", "type": "uint256[]" },
      { "internalType": "uint256[]", "name": "temperatures", "type": "uint256[]" },
      { "internalType": "string[]", "name": "acteurs", "type": "string[]" }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [],
    "name": "getNombreLots",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  }
];

// Notification toast
function showMessage(msg, isError = false) {
  toast.textContent = msg;
  toast.classList.remove('hidden', 'bg-gray-800', 'bg-red-600');
  toast.classList.add(isError ? 'bg-red-600' : 'bg-green-600');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

// Connexion automatique
async function autoConnect() {
  try {
    const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:7545");
    signer = new ethers.Wallet(PRIVATE_KEY, provider);
    contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
    const balance = await signer.getBalance();
    if (walletStatus) {
      walletStatus.innerHTML = `✅ Connecté avec ${signer.address.substring(0,10)}... | Solde : ${ethers.utils.formatEther(balance)} ETH`;
    }
    showMessage("Connexion automatique réussie !");
    await contract.SEUIL_CRITIQUE(); // test
  } catch (err) {
    console.error(err);
    showMessage("Erreur de connexion automatique", true);
  }
}
// Lancer la connexion au chargement

window.addEventListener('DOMContentLoaded', autoConnect);


// Création d'un lot (CORRIGÉ : plus de multiplication par 100)
document.getElementById('createLotBtn').onclick = async () => {
  if (!contract) { showMessage("Connectez-vous d'abord", true); return; }
  const id = document.getElementById('lotId').value.trim();
  const fab = document.getElementById('fabDate').value;
  const exp = document.getElementById('expDate').value;
  const temp = parseFloat(document.getElementById('tempInit').value);
  if (!id || !fab || !exp || isNaN(temp)) { showMessage("Remplissez tous les champs", true); return; }

  const dateFab = Math.floor(new Date(fab).getTime() / 1000);
  const dateExp = Math.floor(new Date(exp).getTime() / 1000);
  const tempDec = Math.floor(temp);  // ← plus de multiplication par 100
  try {
    const tx = await contract.creerLot(id, dateFab, dateExp, tempDec);
    await tx.wait();
    showMessage(`Lot ${id} créé avec succès !`);
    document.getElementById('lotId').value = '';
    document.getElementById('tempInit').value = '';
  } catch (err) {
    console.error(err);
    showMessage("Erreur : " + (err.reason || err.message), true);
  }
};

// Ajout d'un relevé (CORRIGÉ)
document.getElementById('addReleveBtn').onclick = async () => {
  if (!contract) { showMessage("Connectez-vous d'abord", true); return; }
  const id = document.getElementById('releveLotId').value.trim();
  const temp = parseFloat(document.getElementById('releveTemp').value);
  const acteur = document.getElementById('releveActeur').value;
  if (!id || isNaN(temp)) { showMessage("ID et température requis", true); return; }
  const tempDec = Math.floor(temp);  
  
  try {
    const tx = await contract.ajouterReleve(id, tempDec, acteur);
    await tx.wait();
    showMessage(`Relevé ajouté pour ${id} - ${temp}°C`);
    document.getElementById('releveLotId').value = '';
    document.getElementById('releveTemp').value = '';
  } catch (err) {
    showMessage("Erreur : " + (err.reason || err.message), true);
  }
};

// Consultation (CORRIGÉ : affichage sans division par 100)
document.getElementById('searchBtn').onclick = async () => {
  if (!contract) { showMessage("Connectez-vous d'abord", true); return; }
  const id = document.getElementById('searchLotId').value.trim();
  if (!id) return;
  try {
    const infos = await contract.getLotInfos(id);
    const [idRet, dateFab, dateExp, conforme, nbReleves] = infos;
    const dateFabStr = new Date(dateFab * 1000).toLocaleDateString();
    const dateExpStr = new Date(dateExp * 1000).toLocaleDateString();
    const statusColor = conforme ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100";
    const statusIcon = conforme ? "✅ Conforme" : "⚠️ NON CONFORME (rupture de la chaîne du froid)";
    
    document.getElementById('resultCard').classList.remove('hidden');
    document.getElementById('resultCard').innerHTML = `
      <div class="flex justify-between items-center">
        <div><i class="fas fa-box"></i> <strong>Lot ${idRet}</strong></div>
        <div class="px-3 py-1 rounded-full ${statusColor} font-bold">${statusIcon}</div>
      </div>
      <div class="grid grid-cols-2 gap-2 mt-2 text-sm">
        <div>📅 Fabrication : ${dateFabStr}</div>
        <div>⏳ Expiration : ${dateExpStr}</div>
        <div>🌡️ Nombre de relevés : ${nbReleves}</div>
        <div>🔒 Seuil critique : 6°C</div>
      </div>
    `;
    
    const [timestamps, temps, acteurs] = await contract.getHistorique(id);
    const historyDiv = document.getElementById('historyList');
    const historySection = document.getElementById('historySection');
    if (timestamps.length > 0) {
      historySection.classList.remove('hidden');
      historyDiv.innerHTML = '';
      for (let i = 0; i < timestamps.length; i++) {
        const date = new Date(timestamps[i].toNumber() * 1000).toLocaleString();
        const tempC = temps[i].toNumber().toFixed(1);  // ← directement la température (plus de division)
        const danger = temps[i].toNumber() > 6 ? "text-red-500 font-bold" : "text-green-600";
        historyDiv.innerHTML += `
          <div class="border-b pb-2 flex justify-between items-center">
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