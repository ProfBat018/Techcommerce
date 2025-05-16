using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TechCommerce.DTO.Requests;
using TechCommerce.DTO.Response;
using TechCommerce.Services.Interfaces;

namespace TechCommerce.Controllers;


[ApiController]
[Route("api/v1/[controller]/[action]")]
[Authorize(Policy = "AdminPolicy")]
public class CategoryController : ControllerBase
{
    private readonly ICategoryService _categoryService;

    public CategoryController(ICategoryService categoryService)
    {
        _categoryService = categoryService;
    }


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
    
    
    [HttpPost("Create")]
    public async Task<IActionResult> CreateCategoryAsync([FromBody] CreateCategoryDTO dto)
    {
        var res = await _categoryService.CreateCategoryAsync(dto);
        
        return Ok(Result<CategoryResponseDTO>.Success(res));
    }
    
    // [HttpPost("Update")]
    // public async Task<IActionResult> EditCategoryAsync([FromBody] EditCategoryDTO dto)
    // {
    //     var res = await _categoryService.EditCategoryAsync(dto);
    //     
    //     return Ok(Result<CategoryResponseDTO>.Success(res));
    // }
}