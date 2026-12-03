package model

import "time"

type Order struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Cliente     string    `json:"cliente" gorm:"not null"`
	Descripcion string    `json:"descripcion" gorm:"not null"`
	Total       float64   `json:"total" gorm:"not null"`
	Estado      string    `json:"estado" gorm:"not null;default:pendiente"`
	Fecha       time.Time `json:"fecha"`
}
