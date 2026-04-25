// Configuration
let contract;
let signer;

// ⚠️ À MODIFIER APRÈS CHAQUE `truffle migrate --reset`
// Exécutez la commande et copiez l'adresse ici
const CONTRACT_ADDRESS = "0x2B11c6a7a133257bcFAc9203908176d32f6f2B1C";

const walletStatus = document.getElementById('walletStatus');
const toast = document.getElementById('toast');

// ABI simplifiée
const abi = [
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "string",
          "name": "id",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "temperature",
          "type": "uint256"
        }
      ],
      "name": "AlerteThermique",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "string",
          "name": "id",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "dateFab",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "dateExp",
          "type": "uint256"
        }
      ],
      "name": "LotCree",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "string",
          "name": "id",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "temperature",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "acteur",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "bool",
          "name": "conforme",
          "type": "bool"
        }
      ],
      "name": "ReleveAjoute",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "SEUIL_CRITIQUE",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "allLotIds",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "name": "lots",
      "outputs": [
        {
          "internalType": "string",
          "name": "id",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "dateFabrication",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "dateExpiration",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "conforme",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_id",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_dateFabrication",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "_dateExpiration",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "_temperatureInitiale",
          "type": "uint256"
        }
      ],
      "name": "creerLot",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_id",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_temperature",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_acteur",
          "type": "string"
        }
      ],
      "name": "ajouterReleve",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_id",
          "type": "string"
        }
      ],
      "name": "getLotInfos",
      "outputs": [
        {
          "internalType": "string",
          "name": "id",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "dateFab",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "dateExp",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "conforme",
          "type": "bool"
        },
        {
          "internalType": "uint256",
          "name": "nbReleves",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_id",
          "type": "string"
        }
      ],
      "name": "getHistorique",
      "outputs": [
        {
          "internalType": "uint256[]",
          "name": "timestamps",
          "type": "uint256[]"
        },
        {
          "internalType": "uint256[]",
          "name": "temperatures",
          "type": "uint256[]"
        },
        {
          "internalType": "string[]",
          "name": "acteurs",
          "type": "string[]"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [],
      "name": "getNombreLots",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    }
  ];

function showMessage(msg, isError = false) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
  toast.className = `toast ${isError ? 'bg-red-600' : 'bg-green-600'} text-white px-4 py-2 rounded-xl shadow-lg`;
  setTimeout(() => toast.classList.add('hidden'), 3000);
}


// Connexion automatique
async function autoConnect() {
  try {
    walletStatus.innerHTML = "🔄 Connexion à Ganache...";
    
    const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:7545");
    const accounts = await provider.listAccounts();
    
    if (accounts.length === 0) {
      throw new Error("Aucun compte trouvé");
    }
    
    signer = provider.getSigner(0);
    contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
    
    const address = await signer.getAddress();
    const balance = await signer.getBalance();
    
    walletStatus.innerHTML = `✅ Connecté: ${address.substring(0,10)}... | Solde: ${ethers.utils.formatEther(balance)} ETH`;
    walletStatus.className = "bg-green-100 rounded-xl p-3 mb-6 text-center font-semibold text-green-700";
    showMessage("Connexion réussie !");
    
    // Test
    const seuil = await contract.SEUIL_CRITIQUE();
    console.log("Seuil critique:", seuil.toString(), "°C");
    
  } catch (err) {
    console.error(err);
    walletStatus.innerHTML = "❌ Erreur: Vérifiez que Ganache est lancé sur http://127.0.0.1:7545";
    walletStatus.className = "bg-red-100 rounded-xl p-3 mb-6 text-center font-semibold text-red-700";
    showMessage("Erreur de connexion", true);
  }
}

// Création d'un lot
document.getElementById('createLotBtn').onclick = async () => {
  if (!contract) { showMessage("Connectez-vous d'abord", true); return; }
  
  const id = document.getElementById('lotId').value.trim();
  const fab = document.getElementById('fabDate').value;
  const exp = document.getElementById('expDate').value;
  const temp = parseFloat(document.getElementById('tempInit').value);
  
  if (!id || !fab || !exp || isNaN(temp)) {
    showMessage("Remplissez tous les champs", true);
    return;
  }

  const dateFab = Math.floor(new Date(fab).getTime() / 1000);
  const dateExp = Math.floor(new Date(exp).getTime() / 1000);
  
  try {
    const tx = await contract.creerLot(id, dateFab, dateExp, Math.floor(temp));
    await tx.wait();
    showMessage(`Lot ${id} créé !`);
    document.getElementById('lotId').value = '';
    document.getElementById('tempInit').value = '';
  } catch (err) {
    showMessage("Erreur: " + (err.reason || err.message), true);
  }
};

// Ajout relevé
document.getElementById('addReleveBtn').onclick = async () => {
  if (!contract) { showMessage("Connectez-vous d'abord", true); return; }
  
  const id = document.getElementById('releveLotId').value.trim();
  const temp = parseFloat(document.getElementById('releveTemp').value);
  const acteur = document.getElementById('releveActeur').value;
  
  if (!id || isNaN(temp)) {
    showMessage("ID et température requis", true);
    return;
  }
  
  try {
    const tx = await contract.ajouterReleve(id, Math.floor(temp), acteur);
    await tx.wait();
    showMessage(`Relevé ajouté: ${temp}°C`);
    document.getElementById('releveLotId').value = '';
    document.getElementById('releveTemp').value = '';
  } catch (err) {
    showMessage("Erreur: " + (err.reason || err.message), true);
  }
};

// Consultation
document.getElementById('searchBtn').onclick = async () => {
  if (!contract) { showMessage("Connectez-vous d'abord", true); return; }
  
  const id = document.getElementById('searchLotId').value.trim();
  if (!id) return;
  
  try {
    const infos = await contract.getLotInfos(id);
    const [idRet, dateFab, dateExp, conforme, nbReleves] = infos;
    
    const statusColor = conforme ? "text-green-600" : "text-red-600";
    const statusIcon = conforme ? "✅ CONFORME" : "⚠️ NON CONFORME";
    
    document.getElementById('resultCard').classList.remove('hidden');
    document.getElementById('resultCard').innerHTML = `
      <div class="flex justify-between">
        <strong>Lot ${idRet}</strong>
        <span class="font-bold ${statusColor}">${statusIcon}</span>
      </div>
      <div class="text-sm mt-2">
        📅 Fabrication: ${new Date(dateFab * 1000).toLocaleDateString()}<br>
        ⏳ Expiration: ${new Date(dateExp * 1000).toLocaleDateString()}<br>
        🌡️ Relevés: ${nbReleves}<br>
        🔒 Seuil: 6°C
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
        const tempC = temps[i].toNumber();
        const danger = tempC > 6 ? "text-red-500 font-bold" : "text-green-600";
        historyDiv.innerHTML += `
          <div class="border-b pb-2">
            🕐 ${date} | 🌡️ <span class="${danger}">${tempC}°C</span> | 👤 ${acteurs[i]}
          </div>
        `;
      }
    }
  } catch (err) {
    showMessage("Lot introuvable", true);
  }
};

// Lancer au chargement
window.addEventListener('DOMContentLoaded', autoConnect);