App = {
    web3Provider: null,
    contracts: {},
    account: null,

    init: async function () {
        await App.initWeb3();
        await App.initContracts();
        await App.bindUI();
        await App.refresh();
    },

    initWeb3: async function () {
        if (window.ethereum) {
            App.web3Provider = window.ethereum;
            window.web3 = new Web3(ethereum);
            const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
            App.account = accounts[0];
            document.getElementById('account').innerText = "Account: " + App.account;
        } else {
            alert("Please install MetaMask!");
        }
    },

    initContracts: async function () {
        const tokenSaleArtifact = await (await fetch('DappTokenSale.json')).json();
        const tokenArtifact = await (await fetch('DappToken.json')).json();

        App.contracts.DappTokenSale = TruffleContract(tokenSaleArtifact);
        App.contracts.DappTokenSale.setProvider(App.web3Provider);

        App.contracts.DappToken = TruffleContract(tokenArtifact);
        App.contracts.DappToken.setProvider(App.web3Provider);

        App.sale = await App.contracts.DappTokenSale.deployed();
        App.token = await App.contracts.DappToken.deployed();
    },

    bindUI: async function () {
        document.getElementById('buy-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const amount = window.web3.utils.toBN(document.getElementById('amount').value);
            const price = await App.sale.tokenPriceWei();
            const value = price.mul(amount);

            const tx = await App.sale.buyTokens(amount, { from: App.account, value });
            document.getElementById('txhash').innerText = "Tx: " + tx.tx;
            await App.refresh();
        });
    },

    refresh: async function () {
        const price = await App.sale.tokenPriceWei();
        const sold = await App.sale.tokensSold();
        document.getElementById('price').innerText = "Price: " + window.web3.utils.fromWei(price, 'ether') + " ETH / token";
        document.getElementById('sold').innerText = "Sold: " + sold.toString();
    }
};

window.addEventListener('load', App.init);
