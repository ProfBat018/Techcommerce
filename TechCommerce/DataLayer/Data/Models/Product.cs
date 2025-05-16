using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;

public class Product
{
    public Guid Id { get; set; }
    public string ProductName { get; set; } = null!;
    public string Description { get; set; } = null!;
    public string ImagePath { get; set; } = null!;
    public decimal Price { get; set; }

    public ICollection<ProductImage> ProductImages { get; set; }
    public ICollection<ProductCategory> ProductCategories { get; set; }

    public Warehouse? Warehouse { get; set; }
    
}