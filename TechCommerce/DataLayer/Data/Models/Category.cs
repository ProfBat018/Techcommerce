using System;
using System.Collections;
using System.Collections.Generic;

namespace DataLayer.Data.Models;

public  class Category
{
    public string CategoryName { get; set; } = null!;

    public string? CategoryNameRef { get; set; }

    public Category? CategoryNameRefNavigation { get; set; }
    public ICollection<AttributeValue> AttributeValues { get; set; }
    public ICollection<Category> InverseCategoryNameRefNavigation { get; set; }
    public ICollection<Attribute> AttributesRefs { get; set; }
    // public ICollection<Product> ProductRefs { get; set; }
    
    public ICollection<ProductCategory> ProductCategories { get; set; }
}