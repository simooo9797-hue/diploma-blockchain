const DiplomaCertification = artifacts.require("DiplomaCertification");

module.exports = function (deployer) {
  deployer.deploy(DiplomaCertification);
};