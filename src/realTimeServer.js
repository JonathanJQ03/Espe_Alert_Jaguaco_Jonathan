const { Server } = require("socket.io");

module.exports = (httpServer) => {
  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    console.log("Usuario conectado");

    socket.on("alert", (data) => {
      const username = socket.handshake.headers.cookie
        ?.split("; ")
        .find((c) => c.startsWith("username="))
        ?.split("=")[1];

      io.emit("alert", {
        username: username || "Anónimo",
        message: data.message,
        type: data.type,
        time: new Date().toLocaleTimeString(),
      });
    });

    socket.on("disconnect", () => {
      console.log("Usuario desconectado");
    });
  });
};