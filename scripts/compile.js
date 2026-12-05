const hre = require("hardhat");

async function main() {
  await hre.run("compile");
  console.log("NOVA compilation completed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
