# [cite: 152] Use Node.js base image
FROM node:18-alpine

# [cite: 154] Set working directory
WORKDIR /app

# [cite: 156] Copy package files first for caching
COPY package.json ./

# [cite: 157] Install dependencies
RUN npm install

# [cite: 159] Copy the rest of the application source code
COPY . .

# [cite: 161] Compile contracts
RUN npx hardhat compile

# [cite: 163] Default command runs the test suite
CMD ["npx", "hardhat", "test"]