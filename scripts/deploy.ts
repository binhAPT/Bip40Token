// scripts/deploy.ts
import { ethers } from "hardhat";

async function main() {
  // Deploy BEP40Token contract
  const [deployer] = await ethers.getSigners(); // ví đầu tiên trong accounts[]

  console.log("Deploying contracts with account:", deployer.address);
  console.log(
    "Account balance:",
    (await deployer.provider.getBalance(deployer.address)).toString()
  );
  const BEP40Token = await ethers.getContractFactory("BEP40Token");
  const bep40Token = await BEP40Token.deploy({
    maxPriorityFeePerGas: ethers.parseUnits("2", "gwei"), // tip cap >= 1 gwei
    maxFeePerGas: ethers.parseUnits("20", "gwei"),
  });
  await bep40Token.waitForDeployment();
  console.log("BEP40Token deployed to:", await bep40Token.getAddress());

  // Mint 1,000 USDT (18 decimals)
  const mintAmount = ethers.parseUnits("1000", 18);
  const mintTx = await bep40Token.mint(mintAmount);
  await mintTx.wait();
  console.log("Minted 10,000 USDT to deployer:", bep40Token.runner?.address);

  // Show deployer's balance
  const balance = await bep40Token.balanceOf(bep40Token.runner?.address);
  console.log("Deployer balance:", ethers.formatUnits(balance, 18));
}

// Run the deployment script
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
