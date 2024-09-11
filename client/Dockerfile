# Step 1: Use the official Node.js slim image as the base image
FROM node:16-slim

# Step 2: Install necessary packages
RUN apt-get update && apt-get install -y \
  libnss3 \
  libxss1 \
  libasound2 \
  fonts-liberation \
  libatk1.0-0 \
  libatk-bridge2.0-0 \
  libcups2 \
  libgbm1 \
  libxshmfence1 \
  libxrandr2 \
  libxcomposite1 \
  libxdamage1 \
  libxext6 \
  xdg-utils \
  wget \
  --no-install-recommends \
  && apt-get clean \
  && rm -rf /var/lib/apt/lists/*

# Step 3: Set the working directory
WORKDIR /usr/src/app

# Step 4: Copy package.json and package-lock.json to the container
COPY package*.json ./

# Step 5: Install app dependencies (including Puppeteer)
RUN npm install

# Step 6: Copy the rest of the application source code to the container
COPY . .

# Step 7: Expose the app port (if your app runs on a specific port like 3000)
EXPOSE 3000

# Step 8: Command to run your application (change accordingly if you use a different start command)
CMD ["npm", "start"]
