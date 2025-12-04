const http = require("http");

const requestListener = function (req, res) {
  res.setHeader("Content-Type", "text/html");

  res.statusCode = 200;

  const { method } = req;

  if (method === "GET") {
    res.end("<h1>Hello!</h1>");
  }

  if (method === "POST") {
    let body = [];

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      body = Buffer.concat(body).toString();
      const { name } = JSON.parse(body);
      res.end(`<h1>Hai, ${name}!</h1>`);
    });
  }

  if (method === "PUT") {
    res.end("<h1>holaa!</h1>");
  }

  if (method === "DELETE") {
    res.end("<h1>konichiwa!</h1>");
  }
};

const server = http.createServer(requestListener);

const PORT = 5000;

const HOSTNAME = "localhost";

server.listen(PORT, HOSTNAME, () => {
  console.log(`Server is running at http://${HOSTNAME}:${PORT}/`);
});
