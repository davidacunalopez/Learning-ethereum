const { ethers } = require("ethers");
require("dotenv").config();

// Obtener la URL de Alchemy desde las variables de entorno
const alchemyUrl = process.env.ALCHEMY_URL;

// Crear un proveedor usando la URL de Alchemy
const provider = new ethers.JsonRpcProvider(alchemyUrl);

// Indicar la cuenta de la que se quiere conocer el saldo
const address = "0x434ab6b451Ff9fe7Acd259213a895D2e9A0b772A";

// Obtener el saldo de la cuenta
async function getBalance() {
  try {
    const balance = await provider.getBalance(address);
    console.log("Saldo de la cuenta:", ethers.formatEther(balance), "ETH");
  } catch (e) {
    console.error("Error al obtener el saldo de la cuenta", e);
  }
}

getBalance();