const { ethers } = require('ethers');
require('dotenv').config();

// URL del proveedor de Sepolia desde el archivo .env
const sepoliaUrl = process.env.SEPOLIA_URL;

// Crear un proveedor usando la URL de Sepolia
const provider = new ethers.JsonRpcProvider(sepoliaUrl);

// Cargar la billetera desde una clave privada
const privateKey = process.env.PRIVATE_KEY;
const wallet = new ethers.Wallet(privateKey, provider);

async function sendTransaction() {
  // Check wallet balance first
  const balance = await provider.getBalance(wallet.address);
  console.log('Wallet balance:', ethers.formatEther(balance), 'ETH');
  
  // Check if destination is a contract
  const code = await provider.getCode('0x50C2D20B26D4E7F38D2e0993d7a672abA4cd9728');
  const isContract = code !== '0x';
  console.log('Destination is contract:', isContract);
  
  const tx = {
    to: '0x50C2D20B26D4E7F38D2e0993d7a672abA4cd9728', // Dirección de destino que debes especificar
    value: ethers.parseEther('0.0018'), // Cantidad a enviar en ETH
    gasLimit: 50000, // Increased gas limit
    // gasPrice: opcional, puedes dejar que el proveedor determine el precio adecuado
  };

  try {
    const txResponse = await wallet.sendTransaction(tx);
    console.log('Transacción enviada:', txResponse.hash);

    // Esperar a que la transacción sea validada
    const receipt = await txResponse.wait();
    console.log('Transacción validada:', receipt);
  } catch (e) {
    console.error('Error al enviar la transacción', e);
  }
}

sendTransaction();