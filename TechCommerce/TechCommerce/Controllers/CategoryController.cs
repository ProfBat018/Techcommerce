using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using TechCommerce.DTO.Requests;
using TechCommerce.DTO.Response;
using TechCommerce.Hubs;
using TechCommerce.Services.Interfaces;

namespace TechCommerce.Controllers;


[ApiController]
[Route("api/v1/[controller]")]
public class CategoryController : ControllerBase
{
    private readonly ICategoryService _categoryService;
    private readonly IHubContext<CategoriesHub> _hubContext;
    public CategoryController(ICategoryService categoryService, IHubContext<CategoriesHub> hubContext)
    {
        _categoryService = categoryService;
        _hubContext = hubContext;
    }

    [AllowAnonymous]
    [HttpGet("All/{page}/{pageSize}")]
    public async Task<IActionResult> GetCategoriesAsync(int page=1, int pageSize=20)
    {
        var res = await _categoryService.GetCategoriesAsync(page, pageSize);
        
        return Ok(Result<IEnumerable<CategoryResponseDTO>>.Success(res));
    }
    
    [HttpGet("{name}")]
    public async Task<IActionResult> GetCategoryAsync(string name)
    {
        var res = await _categoryService.GetCategoryAsync(name);
        
        return Ok(Result<CategoryResponseDTO>.Success(res));
    }
    
    [Authorize(Policy = "AdminPolicy")]
    [HttpPost("Create")]
    public async Task<IActionResult> CreateCategoryAsync([FromBody] CreateCategoryDTO dto)
    {
        var res = await _categoryService.CreateCategoryAsync(dto);
        await _hubContext.Clients.All.SendAsync("CategoryCreated", res);
        return Ok(Result<CategoryResponseDTO>.Success(res));
    }
    
    // [Authorize(Policy = "AdminPolicy")]
    // [HttpPost("Update")]
    // public async Task<IActionResult> EditCategoryAsync([FromBody] EditCategoryDTO dto)
    // {
    //     var res = await _categoryService.EditCategoryAsync(dto);
    //     await _hubContext.Clients.All.SendAsync("CategoryUpdated", res);
    //     return Ok(Result<CategoryResponseDTO>.Success(res));
    // }

    
    
    // [Authorize(Policy = "AdminPolicy")]
    [HttpDelete("Delete/{name}")]
    public async Task<IActionResult> Delete(string name)
    {
        await _categoryService.DeleteCategoryAsync(name);
        await _hubContext.Clients.All.SendAsync("CategoryDeleted", name);
        return NoContent();
    }
}