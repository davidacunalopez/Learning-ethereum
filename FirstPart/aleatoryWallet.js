//CREA UNA WALLET ALEATORIA

const { ethers } = require("ethers");


const wallet = ethers.Wallet.createRandom();
console.log("Address:", wallet.address);//para conocer la cuenta
console.log("Private Key:", wallet.privateKey); 