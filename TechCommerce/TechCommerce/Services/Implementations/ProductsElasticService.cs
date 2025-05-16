using DataLayer.Data.Contexts;
using DataLayer.Data.Models;
using Microsoft.EntityFrameworkCore;
using Nest;
using TechCommerce.DTO.Elastic;
using TechCommerce.DTO.Response;
using TechCommerce.Services.Interfaces;

namespace TechCommerce.Services.Implementations;

public class ProductsElasticService : IProductsElasticService
{
    private readonly IElasticClient _elastic;
    private readonly TechContext _context;

    public ProductsElasticService(IElasticClient elastic, TechContext context)
    {
        _elastic = elastic;
        _context = context;
    }

    public async Task IndexProductAsync(ProductElasticDTO product)
    {


        var response = await _elastic.IndexDocumentAsync(product);

        if (!response.IsValid)
        {
            Console.WriteLine(
                $"Elastic indexing failed for product {product.productName}: {response.OriginalException?.Message}");
        }
    }

    public Task DeleteProductAsync(Guid id)
    {
        return _elastic.DeleteAsync<ProductResponseDTO>(id.ToString());
    }

    public async Task ReindexAllProductsAsync()
    {
        var products = await _context.Products
            .Select(p => new ProductElasticDTO(p.Id.ToString(), p.ProductName, p.ImagePath, p.Price))
            .ToListAsync();

        foreach (var product in products)
        {
            await IndexProductAsync(product);
        }
    }

    public async Task<IEnumerable<ProductElasticDTO>> SearchAsync(string query)
    {
        var searchResponse = await _elastic.SearchAsync<ProductElasticDTO>(s => s
            .Index("products")
            .Query(q => q
                .Match(m => m
                    .Field(p => p.productName)
                    .Query(query)
                )
            )
        );
        
        if (!searchResponse.IsValid)
        {
            Console.WriteLine($"Elastic search failed: {searchResponse.OriginalException?.Message}");
            return Enumerable.Empty<ProductElasticDTO>();
        }
        
        return searchResponse.Documents;
    }
}