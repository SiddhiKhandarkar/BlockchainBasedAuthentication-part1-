const express = require("express");
const path = require("path");
const fs = require("fs");
const { ethers } = require("ethers"); // <-- IMPORTANT

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Connect to local Hardhat network
const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:8545");
const signer = new ethers.Wallet(
  "ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
  provider
);

// Load ABI and contract address
const abi = JSON.parse(fs.readFileSync("build/contracts_PublicKeyRegistry_sol_PublicKeyRegistry.abi", "utf8"));
const address = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const registry = new ethers.Contract(address, abi, signer);

// Generate challenge
app.get("/challenge/:user", async (req, res) => {
  const challenge = ethers.utils.hexlify(ethers.utils.randomBytes(32));
  res.json({ challenge });
});

// Verify signature
app.post("/verify", async (req, res) => {
  const { userAddress, signature, challenge } = req.body;
  const recovered = ethers.utils.verifyMessage(challenge, signature);

  if (recovered.toLowerCase() === userAddress.toLowerCase()) {
    res.json({ success: true, msg: "Login verified!" });
  } else {
    res.json({ success: false, msg: "Invalid signature" });
  }
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
