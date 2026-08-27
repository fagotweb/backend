const http = require("http");
const { getUsers } = require("./modules/users");

const PORT = process.env.PORT || 3003;
const HOST = "127.0.0.1";

const server = http.createServer((request, response) => {
  // Создаем объект URL, передавая базовый хост
  const urlParsed = new URL(request.url, `http://${HOST}:${PORT}`);
  const searchParams = urlParsed.searchParams;

  // Получаем список всех переданных ключей параметров
  const paramKeys = Array.from(searchParams.keys());

  // 1. Если никакие параметры не переданы
  if (paramKeys.length === 0) {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return response.end("Hello, World!");
  }

  // 2. Обработка ?hello=<name>
  if (searchParams.has("hello")) {
    // Если передан hello, но есть и другие "чужие" параметры
    if (paramKeys.length > 1) {
      response.writeHead(500);
      return response.end();
    }

    const name = searchParams.get("hello");

    // Если параметр пустой (?hello= или просто ?hello)
    if (!name || name.trim() === "") {
      response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      return response.end("Enter a name");
    }

    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return response.end(`Hello, ${name}.`);
  }

  // 3. Обработка ?users
  if (searchParams.has("users")) {
    // Если передан users, но есть другие параметры
    if (paramKeys.length > 1) {
      response.writeHead(500);
      return response.end();
    }

    // Вызываем подключенный модуль для чтения файла
    getUsers((err, data) => {
      if (err) {
        response.writeHead(500);
        return response.end();
      }

      // Меняем Content-Type на application/json
      response.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
      });
      return response.end(data);
    });

    return; // Прерываем выполнение, так как чтение асинхронное
  }

  // 4. Если переданы любые другие параметры
  response.writeHead(500);
  response.end();
});

// Запуск сервера по адресу 127.0.0.1 и порту
server.listen(PORT, HOST, () => {
  console.log(`Сервер успешно запущен по адресу http://${HOST}:${PORT}`);
});