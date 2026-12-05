const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NOVAToken", function () {
  const ONE_TOKEN = 10n ** 18n;
  const MAX_SUPPLY = 1_000_000_000n * ONE_TOKEN;

  async function deployFixture() {
    const [deployer, treasury, alice, bob] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("NOVAToken");
    const token = await Token.deploy(treasury.address);
    await token.waitForDeployment();
    return { token, deployer, treasury, alice, bob };
  }

  it("has the expected name, symbol and decimals", async function () {
    const { token } = await deployFixture();
    expect(await token.name()).to.equal("NOVA");
    expect(await token.symbol()).to.equal("NOVA");
    expect(await token.decimals()).to.equal(18);
  });

  it("mints exactly the fixed maximum supply to the specified treasury", async function () {
    const { token, treasury } = await deployFixture();
    expect(await token.totalSupply()).to.equal(MAX_SUPPLY);
    expect(await token.balanceOf(treasury.address)).to.equal(MAX_SUPPLY);
    expect(await token.MAX_SUPPLY()).to.equal(MAX_SUPPLY);
  });

  it("rejects a zero treasury address", async function () {
    const Token = await ethers.getContractFactory("NOVAToken");
    await expect(Token.deploy(ethers.ZeroAddress))
      .to.be.revertedWithCustomError(Token, "ZeroTreasury");
  });

  it("supports standard ERC-20 transfers", async function () {
    const { token, treasury, alice } = await deployFixture();
    const amount = 125n * ONE_TOKEN;
    await expect(token.connect(treasury).transfer(alice.address, amount))
      .to.emit(token, "Transfer")
      .withArgs(treasury.address, alice.address, amount);
    expect(await token.balanceOf(alice.address)).to.equal(amount);
    expect(await token.balanceOf(treasury.address)).to.equal(MAX_SUPPLY - amount);
  });

  it("supports approve and transferFrom", async function () {
    const { token, treasury, alice, bob } = await deployFixture();
    const amount = 50n * ONE_TOKEN;
    await token.connect(treasury).approve(alice.address, amount);
    await expect(token.connect(alice).transferFrom(treasury.address, bob.address, amount))
      .to.emit(token, "Transfer")
      .withArgs(treasury.address, bob.address, amount);
    expect(await token.balanceOf(bob.address)).to.equal(amount);
    expect(await token.allowance(treasury.address, alice.address)).to.equal(0);
  });

  it("rejects transfers exceeding the sender balance", async function () {
    const { token, alice, bob } = await deployFixture();
    await expect(token.connect(alice).transfer(bob.address, 1n))
      .to.be.revertedWithCustomError(token, "ERC20InsufficientBalance");
  });

  it("does not expose a public mint function", async function () {
    const { token } = await deployFixture();
    expect(token.interface.getFunction("mint")).to.equal(null);
  });

  it("preserves the supply after transfers", async function () {
    const { token, treasury, alice, bob } = await deployFixture();
    await token.connect(treasury).transfer(alice.address, 10n * ONE_TOKEN);
    await token.connect(alice).transfer(bob.address, 3n * ONE_TOKEN);
    expect(await token.totalSupply()).to.equal(MAX_SUPPLY);
  });

  it("rejects transfer to zero address under ERC-20 rules", async function () {
    const { token, treasury } = await deployFixture();
    await expect(token.connect(treasury).transfer(ethers.ZeroAddress, 1n))
      .to.be.revertedWithCustomError(token, "ERC20InvalidReceiver");
  });
});
