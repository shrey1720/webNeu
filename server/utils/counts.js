const fs = require("fs");
const path = require("path");

const countFilePath = path.join(__dirname, "counts.json");

function readCounts() {
  return new Promise((resolve, reject) => {
    fs.readFile(countFilePath, "utf8", (err, data) => {
      if (err) {
        if (err.code === "ENOENT") {
          resolve({ userCount: 0, deletedUserCount: 0 });
        } else {
          reject(err);
        }
      } else {
        try {
          resolve(JSON.parse(data));
        } catch (parseErr) {
          resolve({ userCount: 0, deletedUserCount: 0 });
        }
      }
    });
  });
}

function writeCounts(counts) {
  return new Promise((resolve, reject) => {
    fs.writeFile(countFilePath, JSON.stringify(counts), "utf8", (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

async function incrementUserCount() {
  try {
    let counts = await readCounts();
    counts.userCount += 1;
    await writeCounts(counts);
    return counts.userCount;
  } catch (error) {
    console.error("Error updating user count:", error);
    throw error;
  }
}

async function decrementUserCount() {
  try {
    let counts = await readCounts();
    counts.userCount -= 1;
    await writeCounts(counts);
    return counts.userCount;
  } catch (error) {
    console.error("Error updating user count:", error);
    throw error;
  }
}

async function incrementDeletedUserCount() {
  try {
    let counts = await readCounts();
    counts.deletedUserCount += 1;
    await writeCounts(counts);
    return counts.deletedUserCount;
  } catch (error) {
    console.error("Error updating deleted user count:", error);
    throw error;
  }
}

async function decrementDeletedUserCount() {
  try {
    let counts = await readCounts();
    counts.deletedUserCount -= 1;
    await writeCounts(counts);
    return counts.deletedUserCount;
  } catch (error) {
    console.error("Error updating deleted user count:", error);
    throw error;
  }
}

// Export functions
module.exports = { incrementUserCount, incrementDeletedUserCount, decrementDeletedUserCount, decrementUserCount, readCounts };
