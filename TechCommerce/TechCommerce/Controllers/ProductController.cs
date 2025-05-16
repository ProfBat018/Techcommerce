using Azure.Storage.Blobs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TechCommerce.DTO.Elastic;
using TechCommerce.DTO.Requests;
using TechCommerce.DTO.Response;
using TechCommerce.Services.Interfaces;

namespace TechCommerce.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class ProductController : ControllerBase
{
    private readonly IConfiguration _configuration;
    private readonly IProductService _productService;
    private readonly IProductsElasticService _productsElasticService;



    public ProductController(IProductService productService,  IConfiguration configuration, IProductsElasticService productsElasticService)
    {
        _productService = productService;
        _configuration = configuration;
        _productsElasticService = productsElasticService;
    }

    
    [HttpGet("All/{page}/{pageSize}")]
    public async Task<IActionResult> GetAllProducts(int page, int pageSize, string? sortBy = null, bool ascending = true)
    {
        var result = await _productService.GetProductsAsync(page, pageSize, sortBy, ascending);
        return Ok(result);
    }
    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetProductAsync(string id)
    {
        var res = await _productService.GetProductByIdAsync(id);

        return Ok(Result<ProductResponseDTO>.Success(res));
    }
    
    [HttpGet("Count/{id}")]
    public async Task<IActionResult> GetProductCountAsync(string id)
    {
        var res = await _productService.GetProductCountAsync(id);

        return Ok(Result<int>.Success(res));
    }
    
    [Authorize(Policy = "AdminPolicy")]
    [HttpPost("Image/Add")]
    public async Task<IActionResult> AddProductImageAsync(IFormFile image)
    {
        if (image == null || image.Length == 0)
            return BadRequest("No image uploaded");

        var imagePath = await _productService.UploadProductImageAsync(image);
        
        return Ok(Result<string>.Success(imagePath));
    }
    
    [HttpPost("Update")]
    public async Task<IActionResult> UpdateProductAsync([FromForm] UpdateProductDTO dto, [FromForm] IFormFile? image)
    {
        await _productService.UpdateProductAsync(dto, image);
        return Ok(Result<string>.Success("Продукт успешно обновлён!"));
    }
    
    [HttpPost("Create")]
    public async Task<IActionResult> CreateProductAsync([FromBody] CreateProductDTO dto)
    {
        var res = await _productService.CreateProductAsync(dto);
        
        return Ok(Result<string>.Success($"Продукт {res.ProductName} успешно создан!"));
    }
}