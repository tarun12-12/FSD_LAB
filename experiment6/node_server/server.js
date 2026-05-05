const http = require("http");

const server = http.createServer((req, res) => {

    if (req.method === "GET" && req.url === "/user") {
        const user = {
            name: "Tarun",
            rollno:"24CSR320"
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(user));
    }

    else if (req.method === "POST" && req.url === "/user") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const data = JSON.parse(body);

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                message: "Data received",
                data: data
            }));
        });
    }

    else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});