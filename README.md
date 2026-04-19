# 🍦 Traçabilité Chaîne du Froid – Produits laitiers

## 📌 Description

Application blockchain pour tracer la température des yaourts (usine → transport → magasin).  
Dépassement de 6°C → lot **Non conforme** immédiat.

## 🎯 Fonctionnalités

- 🏭 Usine : créer un lot (ID, dates, température initiale)
- 🚛 Transport / Magasin : ajouter un relevé de température
- 🔍 Consommateur : consulter l’historique d’un lot (températures + statut)

## 🛠️ Technologies

- Solidity, Truffle, Ganache, Ethers.js
- HTML / Tailwind CSS / JavaScript

## 🚀 Installation (Windows)

### 1. Prérequis

- [Node.js](https://nodejs.org/) (v18+)
- [Truffle](https://trufflesuite.com/) : `npm install -g truffle`
- [Ganache GUI](https://trufflesuite.com/ganache/) (Quickstart)

### 2. Lancer la blockchain

Ouvrir Ganache → **Quickstart** (RPC : http://127.0.0.1:7545)

### 3. Compiler et déployer le contrat

```bash
truffle compile
truffle migrate --reset


Lancer l’interface : npx http-server ./frontend -p 3000 ou 3001
http://localhost:3000/usine.html

http://localhost:3000/transport.html

http://localhost:3000/consommateur.html
```
