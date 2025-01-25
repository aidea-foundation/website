import type { Express } from "express";
import { createServer, type Server } from "http";

export function registerRoutes(app: Express): Server {
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    
    // Here you would typically integrate with an email service
    // For now, we'll just send a success response
    res.json({
      success: true,
      message: "Message received successfully",
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
