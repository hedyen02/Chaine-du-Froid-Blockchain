// ==================== CONFIGURATION ====================
const PRIVATE_KEY = "0xc4a190cf51d57446333c83c569bcd6b3f801cd703829243df707595c6fbde621";
const CONTRACT_ADDRESS = "0xF1C86626182B1281E0F8805202Cb3238F1362222";
const RPC_URL = "http://127.0.0.1:7545";

// ==================== ABI (copie complète depuis build/contracts/ControleFraicheur.json) ====================
const ABI = [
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

// ==================== VARIABLES GLOBALES ====================
let contract;
let signer;

// ==================== FONCTIONS UTILITAIRES ====================
function showMessage(msg, isError = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden', 'bg-gray-800', 'bg-red-600');
  toast.classList.add(isError ? 'bg-red-500' : 'bg-green-500');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

async function connect() {
  try {
    const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
    signer = new ethers.Wallet(PRIVATE_KEY, provider);
    contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    await contract.SEUIL_CRITIQUE(); // test
    showMessage("✅ Connecté à la blockchain", false);
    return true;
  } catch (err) {
    console.error(err);
    showMessage("❌ Erreur de connexion à Ganache", true);
    return false;
  }
}