using DataLayer.Data.Contexts;
using Nest;
using TechCommerce.DTO.Requests;
using TechCommerce.Services.Interfaces;

namespace TechCommerce.Services.Implementations;

public class OrderService : IOrderService
{
    private readonly TechContext _context;
    

    public OrderService(TechContext context)
    {
        _context = context;
    }

    public async Task<bool> CreateOrderAsync(CreateOrderDTO createOrderDto)
    {
        
        throw new NotImplementedException();
    }

    public async Task<bool> UpdateOrderAsync(UpdateOrderDTO updateOrderDto)
    {
        throw new NotImplementedException();
    }

    public async Task<bool> DeleteOrderAsync(UpdateOrderDTO deleteOrderDto)
    {
        throw new NotImplementedException();
    }
}