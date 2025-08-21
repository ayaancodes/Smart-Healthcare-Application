# An official Node.js runtime as
FROM node:18

# Sets the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json & package-lock.json
COPY package*.json ./
RUN npm install

# Copy the rest of the backend files
COPY . .

# Use Port 8080 for Cloud Run
ENV PORT=8080
EXPOSE 8080

# Start the server
CMD ["node", "server.js"]
