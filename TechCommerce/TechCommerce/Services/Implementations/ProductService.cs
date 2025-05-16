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

public class ProductService : IProductService
{
    private readonly TechContext _context;
    private readonly BlobServiceClient _blobServiceClient;
    private readonly IConfiguration _configuration;
    private readonly IHubContext<NotificationHub> _hubContext;
    
    
    public ProductService(TechContext context, IConfiguration configuration, IHubContext<NotificationHub> hubContext)
    {
        _context = context;
        _configuration = configuration;
        _hubContext = hubContext;
        _blobServiceClient = new(_configuration["Blob:ConnectionString"]);
    }

    public async Task<Product> CreateProductAsync(CreateProductDTO dto)
    {
        var product = new Product
        {
            Id = Guid.NewGuid(),
            ProductName = dto.ProductName,
            Description = dto.Description,
            Price = dto.Price,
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
        


        await _hubContext.Clients.All.SendAsync("ReceiveNotification", new NotificationMessage
        ( "ProductCreated",
            new { Id = product.Id, Name = product.ProductName }
        ));

        return product;
    }

    public Task<ProductResponseDTO> GetProductByIdAsync(string id)
    {
        var product = _context.Products.Find(Guid.Parse(id));
        
        var productCategories = _context.ProductCategories
            .Include(pc => pc.CategoryRefNavigation)
            .Where(pc => pc.ProductRef == product.Id)
            .Select(pc => pc.CategoryRefNavigation.CategoryNameRef ).ToList();
        
        if (product == null)
        {
            throw new Exception("Product not found");
        }
        
        return Task.FromResult(new ProductResponseDTO(product.Id.ToString(), product.ProductName, product.Description, product.Price, productCategories, product.ImagePath));
    }

    public async Task<int> GetProductCountAsync(string id)
    {
        var product = await _context.Warehouses.FindAsync(Guid.Parse(id));
        
        if (product == null)
        {
            throw new Exception("Product not found");
        }
        
        return product.Count;
    }


    public async Task<PaginatedResult<ShortProductResponseDTO>> GetProductsAsync(int page=1, int pageSize=20, string? sortBy=null, bool ascending=true)
    {
        var query = _context.Products.Include(p => p.Warehouse).AsQueryable();
        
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
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();
        
        return PaginatedResult<ShortProductResponseDTO>.Success(
            items.Select(p => new ShortProductResponseDTO(
                p.Id.ToString(),
                p.ProductName,
                p.Description,
                p.Price,
                p.ImagePath)),
            page,
            pageSize,
            totalCount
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

            var imageUrl = blobClient.Uri.ToString();

            return imageUrl;
    }

    public async Task UpdateProductAsync(UpdateProductDTO dto, IFormFile? image)
    {
        var product = await _context.Products.FindAsync(Guid.Parse(dto.id));

        var productCount = await _context.Warehouses.FindAsync(Guid.Parse(dto.id));
        
        if (productCount.Count != dto.count)
        {
            productCount.Count = dto.count;
            _context.Warehouses.Update(productCount);
        }
        if (product == null)
        {
            throw new Exception("Product not found");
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
        

        
        await _hubContext.Clients.All.SendAsync("ReceiveNotification", new NotificationMessage
        ( "ProductUpdated",
             new { Id = product.Id, Name = product.ProductName }
        ));
    }
}