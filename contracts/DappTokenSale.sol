// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

import "./DappToken.sol";

contract DappTokenSale {
    address public admin;
    DappToken public token;
    uint256 public tokenPriceWei; // số wei / 1 token (đã gồm decimals quy ước ở Token)
    uint256 public tokensSold;

    event Sell(address indexed buyer, uint256 amount, uint256 costWei);

    constructor(DappToken _token, uint256 _tokenPriceWei) {
        admin = msg.sender; // gán admin như yêu cầu
        token = _token;
        tokenPriceWei = _tokenPriceWei;
    }

    function buyTokens(uint256 _amount) external payable {
        uint256 cost = _amount * tokenPriceWei;
        require(msg.value == cost, "Incorrect ETH sent");
        require(token.balanceOf(address(this)) >= _amount, "Not enough tokens");

        tokensSold += _amount;
        require(token.transfer(msg.sender, _amount), "Token transfer failed");
        emit Sell(msg.sender, _amount, cost);
    }

    function endSale() external {
        require(msg.sender == admin, "Only admin");
        require(token.transfer(admin, token.balanceOf(address(this))));
        (bool ok, ) = payable(admin).call{value: address(this).balance}("");
        require(ok, "ETH refund failed");
    }
}
