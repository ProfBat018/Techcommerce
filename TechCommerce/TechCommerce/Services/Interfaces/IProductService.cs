using System.Linq.Expressions;
using DataLayer.Data.Models;
using TechCommerce.DTO.Requests;
using TechCommerce.DTO.Response;

namespace TechCommerce.Services.Interfaces;

public interface IProductService
{
    public Task<Product> CreateProductAsync(CreateProductDTO dto);
    public Task<ProductResponseDTO> GetProductByIdAsync(string id);
    public Task<int> GetProductCountAsync(string id);
    public Task<PaginatedResult<ShortProductResponseDTO>> GetProductsAsync(int page=1, int pageSize=20, string? sortBy=null, bool ascending=true);
    
    public Task<string> UploadProductImageAsync(IFormFile image);
    
    public Task UpdateProductAsync(UpdateProductDTO dto, IFormFile? image);
}

