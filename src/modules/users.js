const fs = require("fs");
const path = require("path");

function getUsers(callback) {  
  const filePath = path.join(__dirname, "..", "data", "users.json");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, data);
  });
}

module.exports = {
  getUsers,
};
