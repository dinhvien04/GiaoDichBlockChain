const DappToken = artifacts.require("DappToken");
const DappTokenSale = artifacts.require("DappTokenSale");

module.exports = async function (deployer) {
    const initialSupply = web3.utils.toBN('1000000');
    await deployer.deploy(DappToken, initialSupply);
    const token = await DappToken.deployed();

    const priceWei = web3.utils.toWei('0.001', 'ether'); // ví dụ: 0.001 ETH / token
    await deployer.deploy(DappTokenSale, token.address, priceWei);

    const tokensForSale = web3.utils
        .toBN('750000')
        .mul(web3.utils.toBN('10').pow(web3.utils.toBN(18))); // 750k token (đã nhân decimals)

    // chuyển token vào contract sale để bán
    await token.transfer(DappTokenSale.address, tokensForSale);
};
