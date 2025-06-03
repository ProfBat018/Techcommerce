using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class Product
{
    public Guid Id { get; set; }

    public string ProductName { get; set; } = null!;

    public string Description { get; set; } = null!;

    public string ImagePath { get; set; } = null!;

    public decimal Price { get; set; }

    public virtual ICollection<ProductImage> ProductImages { get; set; } = new List<ProductImage>();

    public virtual ICollection<ProductTranslation> ProductTranslations { get; set; } = new List<ProductTranslation>();

    public virtual Warehouse? Warehouse { get; set; }
    
    public virtual ICollection<ProductCategory> ProductCategories { get; set; } = new List<ProductCategory>();


}
