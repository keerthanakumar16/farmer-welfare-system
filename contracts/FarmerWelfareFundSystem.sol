// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FarmerWelfareFundSystem {
    address public owner;
    uint256 public totalFunds;
    uint256 public farmerCount;

    mapping(address => bool) public registeredFarmers;
    mapping(address => uint256) public totalReceived;

    event FarmerRegistered(address indexed farmer);
    event FundsDeposited(address indexed from, uint256 amount);
    event FundsDistributed(address indexed farmer, uint256 amount, string schemeId);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function registerFarmer(address farmer) external onlyOwner {
        require(farmer != address(0), "Invalid farmer");
        require(!registeredFarmers[farmer], "Already registered");
        registeredFarmers[farmer] = true;
        farmerCount += 1;
        emit FarmerRegistered(farmer);
    }

    function depositFunds() external payable {
        require(msg.value > 0, "Amount must be greater than zero");
        totalFunds += msg.value;
        emit FundsDeposited(msg.sender, msg.value);
    }

    function distributeFunds(address farmer, uint256 amount, string calldata schemeId) external onlyOwner {
        require(registeredFarmers[farmer], "Farmer not registered");
        require(amount > 0 && address(this).balance >= amount, "Insufficient balance");
        require(bytes(schemeId).length > 0, "Scheme is required");

        totalFunds -= amount;
        totalReceived[farmer] += amount;
        (bool success, ) = payable(farmer).call{value: amount}("");
        require(success, "Transfer failed");

        emit FundsDistributed(farmer, amount, schemeId);
    }
}
