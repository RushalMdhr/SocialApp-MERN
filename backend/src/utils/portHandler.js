const MAX_PORT_ATTEMPTS = 5;

export const startServer = (httpServer, port, attempt = 1) => {
  httpServer.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
  });

  httpServer.on("error", (err) => {
    if (err?.code === "EADDRINUSE") {
      console.warn(`Port ${port} in use.`);
      if (attempt < MAX_PORT_ATTEMPTS) {
        const nextPort = port + 1;
        console.log(`Trying port ${nextPort} (attempt ${attempt + 1}/${MAX_PORT_ATTEMPTS})`);
        httpServer.removeAllListeners("error");
        startServer(httpServer, nextPort, attempt + 1);
      } else {
        console.error(`Failed after ${MAX_PORT_ATTEMPTS} attempts. Exiting.`);
        process.exit(1);
      }
    } else {
      console.error("Server error:", err);
      process.exit(1);
    }
  });
};