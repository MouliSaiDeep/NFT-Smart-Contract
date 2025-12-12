# ERC-721 NFT Collection Task

This project implements an ERC-721 compatible NFT smart contract with a comprehensive test suite, containerized using Docker.

## Project Overview

- **Contract Name:** NftCollection
- **Features:**
  - Standard ERC-721 functionality (Minting, Transfers, Approvals).
  - Configurable Maximum Supply.
  - Access Control (Admin-only minting).
  - Metadata support (`tokenURI`).
- **Tools Used:** Hardhat, Ethers.js, Docker.

## Getting Started

### Prerequisites
- Docker installed on your machine.

### Running Tests via Docker (Recommended)

The easiest way to verify the project is to build and run the Docker container. This handles all dependencies automatically.

1. **Build the Docker Image:**
   ```bash
   docker build -t nft-contract .