using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class Image
{
    public Guid Id { get; set; }

    public string Url { get; set; } = null!;

    public virtual ICollection<ProductImage> ProductImages { get; set; } = new List<ProductImage>();
}
