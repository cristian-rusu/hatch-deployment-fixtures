require("http").createServer((req, res) => res.end(require("fixture-message"))).listen(3000);
