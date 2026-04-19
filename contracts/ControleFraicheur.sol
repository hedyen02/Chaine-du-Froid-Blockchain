// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ControleFraicheur {
    uint public SEUIL_CRITIQUE = 6; // 6°C

    struct Releve {
        uint timestamp;
        uint temperature;
        string acteur;
    }

    struct Lot {
        string id;
        uint dateFabrication;
        uint dateExpiration;
        bool conforme;
        Releve[] historique;
    }

    mapping(string => Lot) public lots;
    string[] public allLotIds;

    // Événements pour l'interface
    event LotCree(string id, uint dateFab, uint dateExp);
    event ReleveAjoute(string id, uint temperature, string acteur, bool conforme);
    event AlerteThermique(string id, uint temperature);

    modifier lotExiste(string memory _id) {
        require(bytes(lots[_id].id).length != 0, "Lot inexistant");
        _;
    }

    // 1. Créer un lot (appelé par l'usine)
    function creerLot(
        string memory _id,
        uint _dateFabrication,
        uint _dateExpiration,
        uint _temperatureInitiale
    ) public {
        require(bytes(lots[_id].id).length == 0, "Lot deja existant");
        require(_temperatureInitiale <= SEUIL_CRITIQUE, "Temperature initiale deja trop elevee");

        Lot storage nouveauLot = lots[_id];
        nouveauLot.id = _id;
        nouveauLot.dateFabrication = _dateFabrication;
        nouveauLot.dateExpiration = _dateExpiration;
        nouveauLot.conforme = true;

        // Ajouter le premier relevé (usine)
        nouveauLot.historique.push(Releve({
            timestamp: block.timestamp,
            temperature: _temperatureInitiale,
            acteur: "Usine"
        }));

        allLotIds.push(_id);
        emit LotCree(_id, _dateFabrication, _dateExpiration);
    }

    // 2. Ajouter un relevé de température (transporteur, entrepôt, supermarché)
    function ajouterReleve(
        string memory _id,
        uint _temperature,
        string memory _acteur
    ) public lotExiste(_id) {
        Lot storage lot = lots[_id];
        
        // Ajout du relevé
        lot.historique.push(Releve({
            timestamp: block.timestamp,
            temperature: _temperature,
            acteur: _acteur
        }));

        // Vérification de conformité
        if (_temperature > SEUIL_CRITIQUE && lot.conforme) {
            lot.conforme = false;
            emit AlerteThermique(_id, _temperature);
        }

        emit ReleveAjoute(_id, _temperature, _acteur, lot.conforme);
    }

    // 3. Obtenir les infos d'un lot
    function getLotInfos(string memory _id) public view lotExiste(_id) returns (
        string memory id,
        uint dateFab,
        uint dateExp,
        bool conforme,
        uint nbReleves
    ) {
        Lot storage lot = lots[_id];
        return (
            lot.id,
            lot.dateFabrication,
            lot.dateExpiration,
            lot.conforme,
            lot.historique.length
        );
    }

    // 4. Obtenir tout l'historique des températures
    function getHistorique(string memory _id) public view lotExiste(_id) returns (
        uint[] memory timestamps,
        uint[] memory temperatures,
        string[] memory acteurs
    ) {
        Lot storage lot = lots[_id];
        uint len = lot.historique.length;
        timestamps = new uint[](len);
        temperatures = new uint[](len);
        acteurs = new string[](len);

        for (uint i = 0; i < len; i++) {
            timestamps[i] = lot.historique[i].timestamp;
            temperatures[i] = lot.historique[i].temperature;
            acteurs[i] = lot.historique[i].acteur;
        }
        return (timestamps, temperatures, acteurs);
    }

    // 5. Nombre total de lots (utile pour l'UI)
    function getNombreLots() public view returns (uint) {
        return allLotIds.length;
    }
}