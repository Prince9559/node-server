
const WebSocket = require("ws");

const server = new WebSocket.Server({
    port: 5000,
    host: "0.0.0.0"
});

let connectedClients = 0;
const MAX_CLIENTS = 4;

server.on("connection", (socket) => {

     
    if (connectedClients >= MAX_CLIENTS) {

        socket.send("Error: Maximum 4 clients allowed!");
        socket.close();

        console.log("Connection rejected! Server is full.");
        return;
    }

    connectedClients++;

    console.log("Client connected");
    console.log("Total Connected Clients:", connectedClients);

    socket.on("message", (data) => {

        let message = data.toString();
        console.log("Message received:", message);

         
        server.clients.forEach((client) => {

            if (client.readyState === WebSocket.OPEN) 
            {

                client.send(message);

            }

        });

    });

     
    socket.on("close", () => {

        connectedClients--;
        console.log("Client disconnected");
        console.log("Total Connected Clients:", connectedClients);

    });

});

console.log("Server waiting for connections...");
