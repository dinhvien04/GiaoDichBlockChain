const DappToken = artifacts.require("DappToken");
const DappTokenSale = artifacts.require("DappTokenSale");

contract("DappTokenSale", (accounts) => {
    it("allows buying tokens at fixed price", async () => {
        const buyer = accounts[1];
        const token = await DappToken.deployed();
        const sale = await DappTokenSale.deployed();

        const price = await sale.tokenPriceWei();
        const amount = web3.utils.toBN('100');
        const value = price.mul(amount);

        const receipt = await sale.buyTokens(amount, { from: buyer, value });
        assert.equal(receipt.logs[0].event, "Sell", "Sell event emitted");

        const bal = await token.balanceOf(buyer);
        assert(bal.gte(amount), "buyer received tokens");
    });
});
