using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;
using TechCommerce.DTO.Requests;

namespace TechCommerce.Controllers;


[ApiController]
[Route("api/v1/[controller]")]
public class OrderController : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetOrders()
    {
        throw new NotImplementedException();
    }
    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetOrder(string orderId)
    {
        throw new NotImplementedException();
    }

    [HttpPost]
    public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDTO request)
    {
        throw new NotImplementedException();
    }
}