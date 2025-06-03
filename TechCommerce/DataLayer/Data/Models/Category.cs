using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;

public partial class Category
{
    public string CategoryName { get; set; } = null!;

    public string? CategoryNameRef { get; set; }

    public virtual ICollection<AttributeValue> AttributeValues { get; set; } = new List<AttributeValue>();

    public virtual Category? CategoryNameRefNavigation { get; set; }

    public virtual ICollection<CategoryTranslation> CategoryTranslations { get; set; } = new List<CategoryTranslation>();

    public virtual ICollection<Category> InverseCategoryNameRefNavigation { get; set; } = new List<Category>();

    public virtual ICollection<Attribute> AttributesRefs { get; set; } = new List<Attribute>();
    public virtual ICollection<ProductCategory> ProductCategories { get; set; } = new List<ProductCategory>();


}
