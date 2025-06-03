using System.Linq.Expressions;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Specialized;
using DataLayer.Data.Contexts;
using DataLayer.Data.Models;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using TechCommerce.DTO.Requests;
using TechCommerce.DTO.Response;
using TechCommerce.Hubs;
using TechCommerce.Services.Interfaces;


namespace TechCommerce.Services.Implementations;

using System.Globalization;
using Microsoft.EntityFrameworkCore;
using Azure.Storage.Blobs;
using Microsoft.AspNetCore.SignalR;

public class ProductService : IProductService
{
    private readonly TechContext _context;
    private readonly BlobServiceClient _blobServiceClient;
    private readonly IConfiguration _configuration;
    private readonly IHubContext<NotificationHub> _hubContext;

    public ProductService(
        TechContext context,
        IConfiguration configuration,
        IHubContext<NotificationHub> hubContext)
    {
        _context = context;
        _configuration = configuration;
        _hubContext = hubContext;
        _blobServiceClient = new BlobServiceClient(_configuration["Blob:ConnectionString"]);
    }

    public async Task<Product> CreateProductAsync(CreateProductDTO dto)
    {
        var product = new Product
        {
            Id = Guid.NewGuid(),
            ProductName = dto.ProductName,
            Description = dto.Description,
            Price = dto.Price,
            ImagePath = string.Empty, 
            ProductImages = new List<ProductImage>()
        };

        if (dto.Images != null)
        {
            foreach (var image in dto.Images)
            {
                var isMain = Path.GetFileName(image.FileName) == dto.MainImageFileName;
                var imageUrl = await UploadProductImageAsync(image);
                var imageEntity = new ProductImage
                {
                    Id = Guid.NewGuid(),
                    Image = new Image
                    {
                        Id = Guid.NewGuid(),
                        Url = imageUrl
                    },
                    IsMainImage = isMain,
                    Product = product
                };
                product.ProductImages.Add(imageEntity);
            }
        }

        if (dto.SelectedBlobImages != null)
        {
            foreach (var imageUrl in dto.SelectedBlobImages)
            {
                var isMain = imageUrl == dto.MainImageFileName;
                var imageEntity = new ProductImage
                {
                    Id = Guid.NewGuid(),
                    Image = new Image
                    {
                        Id = Guid.NewGuid(),
                        Url = imageUrl
                    },
                    IsMainImage = isMain,
                    Product = product
                };
                product.ProductImages.Add(imageEntity);
            }
        }

        _context.Products.Add(product);
        await _context.SaveChangesAsync();

        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;
        var translationEntity = new ProductTranslation
        {
            ProductId = product.Id,
            LanguageCode = languageCode,
            DisplayName = dto.ProductName,
            Description = dto.Description
        };
        _context.ProductTranslations.Add(translationEntity);
        await _context.SaveChangesAsync();

        await _hubContext.Clients.All.SendAsync("ReceiveNotification", new NotificationMessage(
            "ProductCreated",
            new { Id = product.Id, Name = dto.ProductName }
        ));

        return product;
    }

    public async Task<ProductResponseDTO> GetProductByIdAsync(string id)
    {
        if (!Guid.TryParse(id, out var productId))
            throw new Exception("Invalid product ID");

        var productEntity = await _context.Products
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == productId);

        if (productEntity == null)
            throw new Exception("Product not found");

        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;
        var prodTranslation = await _context.ProductTranslations
            .AsNoTracking()
            .FirstOrDefaultAsync(pt =>
                pt.ProductId == productId && pt.LanguageCode == languageCode);

        var displayName = prodTranslation?.DisplayName ?? productEntity.ProductName;
        var description = prodTranslation?.Description ?? productEntity.Description;

        var prodCats = await _context.ProductCategories
            .AsNoTracking()
            .Where(pc => pc.ProductRef == productId)
            .Select(pc => pc.CategoryRef)
            .ToListAsync();

        var categoryTranslations = await _context.CategoryTranslations
            .AsNoTracking()
            .Where(ct => prodCats.Contains(ct.CategoryName) && ct.LanguageCode == languageCode)
            .ToListAsync();

        var categoriesDto = prodCats.Select(catName =>
        {
            var catTrans = categoryTranslations.FirstOrDefault(t => t.CategoryName == catName);
            var catDisplay = catTrans?.DisplayName ?? catName;
            return new CategoryDTO(catName, catDisplay);
        }).ToList();

        return new ProductResponseDTO(
            productEntity.Id.ToString(),
            displayName,
            description,
            productEntity.Price,
            productEntity.ImagePath,
            categoriesDto
        );
    }

    public async Task<int> GetProductCountAsync(string id)
    {
        if (!Guid.TryParse(id, out var productId))
            throw new Exception("Invalid product ID");

        var warehouseEntry = await _context.Warehouses.FindAsync(productId);
        if (warehouseEntry == null)
            throw new Exception("Product not found");

        return warehouseEntry.Count;
    }

    public async Task<PaginatedResult<ShortProductResponseDTO>> GetProductsAsync(
        int page = 1,
        int pageSize = 20,
        string? sortBy = null,
        bool ascending = true)
    {
        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;

        var query = _context.Products
            .Include(p => p.Warehouse)
            .AsQueryable();

        query = sortBy switch
        {
            "name" => ascending ? query.OrderBy(p => p.ProductName) : query.OrderByDescending(p => p.ProductName),
            "price" => ascending ? query.OrderBy(p => p.Price) : query.OrderByDescending(p => p.Price),
            "count" => ascending
                ? query.OrderBy(p => p.Warehouse != null ? p.Warehouse.Count : 0)
                : query.OrderByDescending(p => p.Warehouse != null ? p.Warehouse.Count : 0),
            _ => query.OrderBy(p => p.ProductName)
        };

        var totalCount = await query.CountAsync();

        var prodsOnPage = await query
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(p => new
            {
                p.Id,
                p.Price,
                p.ImagePath
            })
            .ToListAsync();

        var idsOnPage = prodsOnPage.Select(x => x.Id).ToList();

        var prodTranslations = await _context.ProductTranslations
            .AsNoTracking()
            .Where(pt => idsOnPage.Contains(pt.ProductId) && pt.LanguageCode == languageCode)
            .ToListAsync();

        var itemsDto = prodsOnPage.Select(p =>
        {
            var tr = prodTranslations.FirstOrDefault(t => t.ProductId == p.Id);
            var name = tr?.DisplayName ?? string.Empty;
            return new ShortProductResponseDTO(
                p.Id.ToString(),
                name,
                p.Price,
                p.ImagePath
            );
        }).ToList();

        return PaginatedResult<ShortProductResponseDTO>.Success(
            itemsDto, page, pageSize, totalCount
        );
    }

    public async Task<string> UploadProductImageAsync(IFormFile image)
    {
        var containerClient = _blobServiceClient.GetBlobContainerClient(_configuration["Blob:ContainerName"]);
        await containerClient.CreateIfNotExistsAsync(Azure.Storage.Blobs.Models.PublicAccessType.Blob);

        var fileExtension = Path.GetExtension(image.FileName);
        var uniqueFileName = $"{Guid.NewGuid()}{fileExtension}";

        var blobClient = containerClient.GetBlobClient(uniqueFileName);
        await blobClient.UploadAsync(image.OpenReadStream(), new Azure.Storage.Blobs.Models.BlobHttpHeaders
        {
            ContentType = image.ContentType
        });

        return blobClient.Uri.ToString();
    }

    public async Task UpdateProductAsync(UpdateProductDTO dto, IFormFile? image)
    {
        if (!Guid.TryParse(dto.id, out var productId))
            throw new Exception("Invalid product ID");

        var product = await _context.Products.FindAsync(productId);
        if (product == null)
            throw new Exception("Product not found");

        var warehouseEntry = await _context.Warehouses.FindAsync(productId);
        if (warehouseEntry != null && warehouseEntry.Count != dto.count)
        {
            warehouseEntry.Count = dto.count;
            _context.Warehouses.Update(warehouseEntry);
        }

        product.ProductName = dto.productName;
        product.Description = dto.description;
        product.Price = dto.price;

        if (image != null)
        {
            var newImagePath = await UploadProductImageAsync(image);
            product.ImagePath = newImagePath;
        }
        else
        {
            product.ImagePath = dto.imagePath;
        }

        _context.Products.Update(product);
        await _context.SaveChangesAsync();

        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;
        var existingTranslation = await _context.ProductTranslations
            .FirstOrDefaultAsync(pt => pt.ProductId == productId && pt.LanguageCode == languageCode);

        if (existingTranslation != null)
        {
            existingTranslation.DisplayName = dto.productName;
            existingTranslation.Description = dto.description;
            _context.ProductTranslations.Update(existingTranslation);
        }
        else
        {
            var newTranslation = new ProductTranslation
            {
                ProductId = productId,
                LanguageCode = languageCode,
                DisplayName = dto.productName,
                Description = dto.description
            };
            _context.ProductTranslations.Add(newTranslation);
        }

        await _context.SaveChangesAsync();

        await _hubContext.Clients.All.SendAsync("ReceiveNotification", new NotificationMessage(
            "ProductUpdated",
            new { Id = product.Id, Name = product.ProductName }
        ));
    }
}

