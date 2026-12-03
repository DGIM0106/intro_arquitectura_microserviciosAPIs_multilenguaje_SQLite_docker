package main

import (
	"go-api/internal/config"
	"go-api/internal/handler"
	"go-api/internal/repository"
	"go-api/internal/service"
	"log"
	"os"

	"github.com/gin-gonic/gin"
)

func main() {
	db := config.InitDB()

	orderRepo := repository.NewOrderRepository(db)
	orderService := service.NewOrderService(orderRepo)
	orderHandler := handler.NewOrderHandler(orderService)

	r := gin.Default()
	r.GET("/health", orderHandler.Health)
	r.POST("/orders", orderHandler.Create)
	r.GET("/orders", orderHandler.FindAll)
	r.GET("/orders/:id", orderHandler.FindByID)
	r.PUT("/orders/:id", orderHandler.UpdateStatus)
	r.PATCH("/orders/:id/status", orderHandler.UpdateStatus)
	r.DELETE("/orders/:id", orderHandler.Delete)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8002"
	}

	if err := r.Run(":" + port); err != nil {
		log.Fatalf("error iniciando servidor: %v", err)
	}
}
