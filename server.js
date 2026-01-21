const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 }, () => {
    console.log("Signaling server is now listening on port 8080")
});

// Broadcast to all.
wss.broadcast = (ws, data) => {
    wss.clients.forEach((client) => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(data);
        }
    });
};

wss.on('connection', (ws) => {
    console.log(`Client connected. Total connected clients: ${wss.clients.size}`)
    
    ws.onmessage = (message) => {
        console.log(message.data + "\n");
        wss.broadcast(ws, message.data);
    }

    ws.onclose = () => {
        console.log(`Client disconnected. Total connected clients: ${wss.clients.size}`)
    }
});

/*
const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;

// roomId -> Set of clients
const rooms = {};

const wss = new WebSocket.Server({
  port: PORT,
  host: "172.17.34.114"
});

console.log("🚀 WebRTC signaling server running on port", PORT);

wss.on("connection", (ws, req) => {
  console.log("✅ Client connected:", req.socket.remoteAddress);

  ws.on("message", (message) => {
    let data;
    try {
      data = JSON.parse(message.toString());
    } catch (e) {
      console.error("❌ Invalid JSON:", message.toString());
      return;
    }

    console.log("📩 Received:", data.type);

    // 1️⃣ Join room
    if (data.type === "join") {
      const { roomId } = data;
      ws.roomId = roomId;

      rooms[roomId] = rooms[roomId] || new Set();
      rooms[roomId].add(ws);

      console.log(`👥 Client joined room: ${roomId}`);
      return;
    }

    if (
      data.type === "offer" ||
      data.type === "answer" ||
      data.type === "ice-candidate"
    ) {
      const room = rooms[ws.roomId];
      if (!room) return;

      room.forEach(client => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(data));
        }
      });
    }
  });

  ws.on("close", () => {
    console.log("❌ Client disconnected");

    if (ws.roomId && rooms[ws.roomId]) {
      rooms[ws.roomId].delete(ws);
      if (rooms[ws.roomId].size === 0) {
        delete rooms[ws.roomId];
      }
    }
  });

  ws.on("error", (err) => {
    console.error("⚠️ WebSocket error:", err);
  });
});
*/