
const test = require("node:test");
const assert = require("node:assert");
const createServer = require("./app");

test("Server should return the correct response", async () => {
    const server = createServer();

    await new Promise(resolve => {
        server.listen(0, resolve);
    });

    try {
        const port = server.address().port;

        const response = await fetch(
            `http://localhost:${port}`
        );

        assert.strictEqual(response.status, 200);

        const message = await response.text();

        assert.strictEqual(
            message,
            "Hello! My Node.js application is running."
        );
    } finally {
        await new Promise((resolve, reject) => {
            server.close(error => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});
