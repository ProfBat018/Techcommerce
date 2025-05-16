using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TechCommerce.Services.Interfaces;

namespace TechCommerce.Controllers;

[ApiController]
[AllowAnonymous]
[Route("api/v1/[controller]")]
public class SearchController : ControllerBase
{
    private readonly IProductsElasticService _elasticService;

    public SearchController(IProductsElasticService elasticService)
    {
        _elasticService = elasticService;
    }

    [HttpGet("products/{query}")]
    public async Task<IActionResult> SearchProducts(string query)
    {
        var result = await _elasticService.SearchAsync(query);
        return Ok(result);
    }
}