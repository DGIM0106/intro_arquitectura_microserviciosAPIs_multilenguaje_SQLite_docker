package service

import (
	"go-api/internal/model"
	"go-api/internal/repository"
	"time"
)

type Result[T any] struct {
	Data T
	Err  error
}

type OrderService struct {
	repo *repository.OrderRepository
}

func NewOrderService(repo *repository.OrderRepository) *OrderService {
	return &OrderService{repo: repo}
}

func (s *OrderService) CreateAsync(order model.Order) <-chan Result[*model.Order] {
	ch := make(chan Result[*model.Order], 1)
	go func() {
		defer close(ch)
		if order.Estado == "" {
			order.Estado = "pendiente"
		}
		if order.Fecha.IsZero() {
			order.Fecha = time.Now()
		}
		err := s.repo.Create(&order)
		ch <- Result[*model.Order]{Data: &order, Err: err}
	}()
	return ch
}

func (s *OrderService) FindAllAsync() <-chan Result[[]model.Order] {
	ch := make(chan Result[[]model.Order], 1)
	go func() {
		defer close(ch)
		orders, err := s.repo.FindAll()
		ch <- Result[[]model.Order]{Data: orders, Err: err}
	}()
	return ch
}

func (s *OrderService) FindByIDAsync(id uint) <-chan Result[*model.Order] {
	ch := make(chan Result[*model.Order], 1)
	go func() {
		defer close(ch)
		order, err := s.repo.FindByID(id)
		ch <- Result[*model.Order]{Data: order, Err: err}
	}()
	return ch
}

func (s *OrderService) UpdateStatusAsync(id uint, estado string) <-chan Result[*model.Order] {
	ch := make(chan Result[*model.Order], 1)
	go func() {
		defer close(ch)
		order, err := s.repo.UpdateStatus(id, estado)
		ch <- Result[*model.Order]{Data: order, Err: err}
	}()
	return ch
}

func (s *OrderService) DeleteAsync(id uint) <-chan error {
	ch := make(chan error, 1)
	go func() {
		defer close(ch)
		ch <- s.repo.Delete(id)
	}()
	return ch
}
