# 1. Start from a standard, lightweight Node.js image
FROM node:18-alpine

# 2. Set the working directory inside the container
# All future commands will run from here
WORKDIR /app

# 3. Copy package.json and package-lock.json first
# This is an optimization. Docker will only re-run 'npm install' if these files change.
COPY package*.json ./

# 4. Install the project's dependencies
RUN npm install

# 5. Copy the rest of the application's source code
COPY . .

# 6. Expose the port that the server will run on
EXPOSE 5050

# 7. Define the command to run the application when the container starts
CMD ["node", "server.js"]