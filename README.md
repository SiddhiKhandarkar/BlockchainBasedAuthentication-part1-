# Blockchain-Based Passwordless Authentication System

A decentralized passwordless authentication prototype that uses blockchain technology and cryptographic wallet signatures to authenticate users without relying on traditional passwords.

## 📌 Project Overview

Traditional authentication systems rely on usernames and passwords, which can be vulnerable to phishing, password theft, credential leaks, and unauthorized access.

This project explores a blockchain-based passwordless authentication mechanism using Ethereum smart contracts and MetaMask wallet signatures.

Instead of entering a password, users authenticate by signing a randomly generated cryptographic challenge using their wallet. The backend verifies the signature to validate the user's identity.

## 🎯 Objectives

- Implement passwordless authentication using blockchain technology.
- Use cryptographic signatures for identity verification.
- Store and retrieve public keys using an Ethereum smart contract.
- Reduce dependency on traditional password-based authentication.
- Explore decentralized identity verification.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Solidity | Smart contract development |
| Ethereum | Blockchain platform |
| Hardhat | Local blockchain development and deployment |
| MetaMask | Wallet-based authentication |
| Ethers.js | Blockchain interaction and signature verification |
| Node.js | Backend runtime |
| Express.js | REST API development |
| HTML, CSS, JavaScript | Frontend |

## ⚙️ System Architecture

The project follows a client-server-blockchain architecture.

1. **User Interface:** User initiates the authentication process.
2. **MetaMask Wallet:** User signs the generated challenge using their wallet.
3. **Backend (Express.js):** Generates authentication challenges and verifies signatures.
4. **Ethers.js:** Handles cryptographic signature verification and blockchain interaction.
5. **Ethereum Smart Contract:** Maintains registered public keys.

## 🔐 Authentication Workflow

1. The user initiates the login process.
2. The backend generates a random cryptographic challenge.
3. The challenge is returned to the frontend.
4. The user signs the challenge using their MetaMask wallet.
5. The frontend sends the wallet address, signature, and challenge to the backend.
6. The backend recovers the signer's wallet address using Ethers.js.
7. The recovered address is compared with the submitted wallet address.
8. If they match, authentication is accepted; otherwise, it is rejected.

## 📜 Smart Contract

The `PublicKeyRegistry.sol` smart contract provides:

- `registerPublicKey()`: Registers a public key against a username hash.
- `getPublicKey()`: Retrieves the registered public key.
- `PublicKeyRegistered`: Event emitted when a public key is registered.

## 📂 Project Structure

```text
BlockchainBasedAuthentication-part1-/
│
├── build/
│   └── Smart contract ABI and bytecode
│
├── contracts/
│   └── PublicKeyRegistry.sol
│
├── public/
│   └── Frontend files
│
├── scripts/
│
├── test/
│
├── deploy_registry.js
├── hardhat.config.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- MetaMask browser extension
- Git
- Basic knowledge of Ethereum and blockchain development

### 1. Clone the repository

```bash
git clone https://github.com/SiddhiKhandarkar/BlockchainBasedAuthentication-part1-.git

cd BlockchainBasedAuthentication-part1-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the local blockchain

```bash
npx hardhat node
```

Keep this terminal running.

### 4. Compile the smart contract

Generate the ABI and bytecode required by the deployment script, using the configured Solidity compiler.

### 5. Deploy the smart contract

```bash
node deploy_registry.js
```

Update the deployed contract address in `server.js` if it changes.

### 6. Start the backend server

```bash
node server.js
```

### 7. Access the application

Open the application in your browser:

```text
http://localhost:3000
```

Connect MetaMask to the local Hardhat network before testing wallet authentication.

## 🛡️ Security Concepts Explored

- Passwordless authentication
- Cryptographic digital signatures
- Challenge-response authentication
- Public-key registration
- Blockchain-based identity management
- Decentralized authentication

**Note:** This is an academic prototype intended for local demonstration and learning. Additional security controls, including challenge expiration, replay protection, secure key management, and authentication session handling, are required before production deployment.

## 🔮 Future Enhancements

- Implement challenge expiration and replay attack prevention.
- Introduce secure private-key management using environment variables.
- Add stronger user identity and wallet ownership validation.
- Implement secure session management.
- Deploy smart contracts to an Ethereum test network.
- Improve frontend usability and authentication feedback.

## 👩‍💻 Author

**Siddhi Khandarkar**

Computer Engineering | Blockchain & Software Development

GitHub: [SiddhiKhandarkar](https://github.com/SiddhiKhandarkar)

---

⭐ If you find this project interesting, feel free to explore the repository!
