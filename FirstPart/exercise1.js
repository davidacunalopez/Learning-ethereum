const { ethers } = require('ethers');
require('dotenv').config();

// Crear proveedor
const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_URL);

// Crear wallet firmante
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Dirección y ABI del contrato
const contractAddress = process.env.CONTRACT_ADDRESS;
const abi = JSON.parse(process.env.CONTRACT_ABI); // El ABI debe ser un JSON válido

async function sendTransaction() {
  try {
    // Check balance first
    const balance = await provider.getBalance(wallet.address);
    console.log('Wallet balance:', ethers.formatEther(balance), 'ETH');
    
    // Debug contract setup
    console.log('Contract address:', contractAddress);
    console.log('ABI length:', abi.length);
    console.log('ABI functions:', abi.filter(item => item.type === 'function').map(f => f.name));
    
    // Conectar contrato al wallet para poder firmar transacciones
    const contract = new ethers.Contract(contractAddress, abi, wallet);

    // Check if the function exists
    console.log('Contract has depositar function:', contract.depositar ? 'YES' : 'NO');
    
    // Get the transaction data before sending
    const txData = contract.interface.encodeFunctionData('depositar');
    console.log('Transaction data:', txData);

    // Llamar a la función depositar con ETH
    const txResponse = await contract.depositar({
      value: ethers.parseEther("0.001"),
      gasLimit: 100000,
    });

    console.log('Transacción enviada:', txResponse.hash);
    const receipt = await txResponse.wait();
    console.log('Transacción confirmada en el bloque:', receipt.blockNumber);

  } catch (e) {
    console.error('Error al enviar la transacción:', e);
  }
}

sendTransaction();
