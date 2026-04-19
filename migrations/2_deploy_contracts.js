const ControleFraicheur = artifacts.require("ControleFraicheur");

module.exports = function (deployer) {
  deployer.deploy(ControleFraicheur);
};