// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract ControleFraicheur {
    uint public SEUIL_CRITIQUE = 6;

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

    event LotCree(string id, uint dateFab, uint dateExp);
    event ReleveAjoute(string id, uint temperature, string acteur, bool conforme);
    event AlerteThermique(string id, uint temperature);

    function creerLot(
        string memory _id,
        uint _dateFabrication,
        uint _dateExpiration,
        uint _temperatureInitiale
    ) public {
        require(bytes(lots[_id].id).length == 0, "Lot deja existant");
        require(_temperatureInitiale <= SEUIL_CRITIQUE, "Temperature initiale trop elevee");

        Lot storage nouveauLot = lots[_id];
        nouveauLot.id = _id;
        nouveauLot.dateFabrication = _dateFabrication;
        nouveauLot.dateExpiration = _dateExpiration;
        nouveauLot.conforme = true;

        nouveauLot.historique.push(Releve({
            timestamp: block.timestamp,
            temperature: _temperatureInitiale,
            acteur: "Usine"
        }));

        allLotIds.push(_id);
        emit LotCree(_id, _dateFabrication, _dateExpiration);
    }

    function ajouterReleve(
        string memory _id,
        uint _temperature,
        string memory _acteur
    ) public {
        require(bytes(lots[_id].id).length != 0, "Lot inexistant");
        
        Lot storage lot = lots[_id];
        
        lot.historique.push(Releve({
            timestamp: block.timestamp,
            temperature: _temperature,
            acteur: _acteur
        }));

        if (_temperature > SEUIL_CRITIQUE && lot.conforme) {
            lot.conforme = false;
            emit AlerteThermique(_id, _temperature);
        }

        emit ReleveAjoute(_id, _temperature, _acteur, lot.conforme);
    }

    function getLotInfos(string memory _id) public view returns (
        string memory id,
        uint dateFab,
        uint dateExp,
        bool conforme,
        uint nbReleves
    ) {
        require(bytes(lots[_id].id).length != 0, "Lot inexistant");
        Lot storage lot = lots[_id];
        return (
            lot.id,
            lot.dateFabrication,
            lot.dateExpiration,
            lot.conforme,
            lot.historique.length
        );
    }

    function getHistorique(string memory _id) public view returns (
        uint[] memory timestamps,
        uint[] memory temperatures,
        string[] memory acteurs
    ) {
        require(bytes(lots[_id].id).length != 0, "Lot inexistant");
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

    function getNombreLots() public view returns (uint) {
        return allLotIds.length;
    }
}