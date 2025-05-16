using DataLayer.Data.Models;
using TechCommerce.DTO.Elastic;
using TechCommerce.DTO.Response;

namespace TechCommerce.Services.Interfaces;

public interface IProductsElasticService
{
    Task IndexProductAsync(ProductElasticDTO product);
    Task DeleteProductAsync(Guid id);
    public Task ReindexAllProductsAsync();
    Task<IEnumerable<ProductElasticDTO>> SearchAsync(string query);
}