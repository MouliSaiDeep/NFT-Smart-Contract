const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NftCollection", function () {
  let NftCollection;
  let nft;
  let owner;
  let addr1;
  let addr2;

  // [cite: 140] Deploy fresh contract before each test
  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const NftFactory = await ethers.getContractFactory("NftCollection");
    // Name: "TestNFT", Symbol: "TNFT", MaxSupply: 5
    nft = await NftFactory.deploy("TestNFT", "TNFT", 5); 
  });

  // [cite: 142] Test Initial Configuration
  it("Should set the right owner and max supply", async function () {
    expect(await nft.maxSupply()).to.equal(5);
    expect(await nft.owner()).to.equal(owner.address);
  });

  // [cite: 143] Test Minting
  it("Should mint successfully and update balance", async function () {
    await nft.safeMint(addr1.address, 1);
    expect(await nft.balanceOf(addr1.address)).to.equal(1);
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
    expect(await nft.totalSupply()).to.equal(1);
  });

  // [cite: 146] Test Minting limits
  it("Should fail to mint beyond max supply", async function () {
    // Mint 5 tokens (Max is 5)
    for(let i=1; i<=5; i++) {
        await nft.safeMint(addr1.address, i);
    }
    // Attempt 6th mint
    await expect(nft.safeMint(addr1.address, 6)).to.be.revertedWith("Max supply exceeded");
  });

  // [cite: 145] Test Invalid Transfer
  it("Should fail if sender is not owner or approved", async function () {
    await nft.safeMint(addr1.address, 1);
    // addr2 tries to transfer addr1's token
    await expect(
      nft.connect(addr2).transferFrom(addr1.address, addr2.address, 1)
    ).to.be.revertedWith("Caller is not owner nor approved");
  });

  // [cite: 143] Test Valid Transfer
  it("Should transfer token correctly", async function () {
    await nft.safeMint(addr1.address, 1);
    
    // addr1 transfers to addr2
    await nft.connect(addr1).transferFrom(addr1.address, addr2.address, 1);
    
    expect(await nft.ownerOf(1)).to.equal(addr2.address);
    expect(await nft.balanceOf(addr1.address)).to.equal(0);
    expect(await nft.balanceOf(addr2.address)).to.equal(1);
  });

  // [cite: 144] Test Approvals
  it("Should allow approved address to transfer", async function () {
    await nft.safeMint(addr1.address, 1);
    
    // addr1 approves addr2
    await nft.connect(addr1).approve(addr2.address, 1);
    
    // addr2 transfers token from addr1 to itself
    await nft.connect(addr2).transferFrom(addr1.address, addr2.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr2.address);
  });
});