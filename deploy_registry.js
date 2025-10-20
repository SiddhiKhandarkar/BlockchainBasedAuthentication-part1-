const fs = require("fs");
const { ethers } = require("ethers");

async function main() {
  const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:8545");

  const signer = new ethers.Wallet(
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    provider
  );

  const abi = JSON.parse(fs.readFileSync("build/contracts_PublicKeyRegistry_sol_PublicKeyRegistry.abi", "utf8"));
  const bytecode = fs.readFileSync("build/contracts_PublicKeyRegistry_sol_PublicKeyRegistry.bin", "utf8");

  const factory = new ethers.ContractFactory(abi, bytecode, signer);

  const contract = await factory.deploy();
  await contract.deployed();

  console.log("PublicKeyRegistry deployed to:", contract.address);
}

main().catch(console.error);
