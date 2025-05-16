using TechCommerce.DTO.Requests;

namespace TechCommerce.Services.Interfaces;

public interface IOrderService
{
    Task<bool> CreateOrderAsync(CreateOrderDTO createOrderDto);
    Task<bool> UpdateOrderAsync(UpdateOrderDTO updateOrderDto);
    Task<bool> DeleteOrderAsync(UpdateOrderDTO deleteOrderDto);
}