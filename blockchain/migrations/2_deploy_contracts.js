const Storage =artifacts.require("Voting.sol");
module.exports = function (deployer) {
    deployer.deploy(Storage);
};