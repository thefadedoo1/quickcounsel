const { Server } = require("socket.io");

module.exports = server => {
  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", socket => {
    socket.on("join-room", roomId => {
      socket.join(roomId);
      socket.to(roomId).emit("user-joined");
    });

    socket.on("offer", (offer, roomId) =>
      socket.to(roomId).emit("offer", offer)
    );

    socket.on("answer", (answer, roomId) =>
      socket.to(roomId).emit("answer", answer)
    );

    socket.on("ice-candidate", (c, roomId) =>
      socket.to(roomId).emit("ice-candidate", c)
    );
  });
};
