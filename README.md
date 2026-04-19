# 🍦 Traçabilité de la Chaîne du Froid – Produits Laitiers / Yaourts

## 📌 Présentation du projet

Cette application **blockchain** permet de tracer la chaîne du froid des produits laitiers (yaourts) de l'usine jusqu'au consommateur.  
Chaque relevé de température est stocké de manière **immuable** et horodatée. Si un relevé dépasse le seuil critique de **6°C**, le lot est automatiquement marqué **"Non conforme"** et ne pourra plus jamais changer de statut.

L'application se compose de :

- Un **smart contract Solidity** (logique métier)
- Une **interface web moderne** (HTML/CSS/JS) séparée en trois rôles : Usine, Transport/Entrepôt/Magasin, Consommateur
- Une **blockchain locale** (Ganache) pour le développement

---

## 🎯 Fonctionnalités

| Rôle                                     | Actions                                                                                                                     |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 🏭 **Usine**                             | Créer un lot avec un identifiant unique, une date de fabrication, une date d'expiration et une température initiale (≤ 6°C) |
| 🚛 **Transporteur / Entrepôt / Magasin** | Ajouter un relevé de température lors de la réception (avec le nom de l'acteur)                                             |
| 🔍 **Consommateur**                      | Consulter l'historique complet d'un lot et voir son statut (conforme / non conforme)                                        |
| ⚠️ **Alerte automatique**                | Dès qu'un relevé > 6°C est ajouté, le lot devient définitivement non conforme et une alerte visuelle apparaît               |

---

## 🛠️ Technologies utilisées

| Technologie          | Rôle                                                                            |
| -------------------- | ------------------------------------------------------------------------------- |
| Solidity 0.8.19      | Smart contract (définition des lots, relevés, seuil critique)                   |
| Truffle              | Compilation, tests et déploiement du contrat                                    |
| Ganache (GUI)        | Blockchain Ethereum locale (port 7545)                                          |
| Ethers.js (v5)       | Communication entre l'interface web et la blockchain                            |
| HTML5 / Tailwind CSS | Interface responsive, moderne et "cute"                                         |
| JavaScript (ES6)     | Logique d'interaction (connexion automatique, envoi de transactions, affichage) |
| Git / GitHub         | Versionnement et partage du code                                                |

---

## 🚀 Installation et exécution (guide pas à pas)

### 1️⃣ Prérequis – Installer les outils nécessaires

#### ✅ Node.js (v18 ou v20 recommandé)

- Téléchargez et installez depuis [nodejs.org](https://nodejs.org) (version LTS)
- Vérifiez l'installation :

  ```bash
  node -v
  npm -v




   **Truffle (framework Ethereum)   : npm install -g truffle*
   **http-server (serveur web local) :  npm install -g http-server

   **Compiler et déployer le smart contract :
  Assurez-vous que Ganace tourne (port 7545).
  Puis, dans le terminal (à la racine du projet) :
  truffle compile
  truffle migrate --reset
    **Lancer l'application web(Depuis la racine du projet)  :  http-server ./frontend -p 3000 ou npx http-server ./frontend -p 3000
  ```

http://localhost:3000

Ouvrez votre navigateur et allez à :

Usine : http://localhost:3000/usine.html

Transport / Magasin : http://localhost:3000/transport.html

Consommateur : http://localhost:3000/consommateur.html
