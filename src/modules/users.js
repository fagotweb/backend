const fs = require('fs');
const path = require('path');

/**
 * Читает файл data/users.json и вызывает callback с результатом
 * @param {function} callback - Функция (error, data)
 */
function getUsers(callback) {
    // Поднимаемся из папки src на уровень выше и заходим в data/users.json
    const filePath = path.join(__dirname, '..', 'data', 'users.json');
    
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return callback(err, null);
        }
        callback(null, data);
    });
}

module.exports = {
    getUsers
};