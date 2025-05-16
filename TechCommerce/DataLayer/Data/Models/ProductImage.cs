using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;

public partial class ProductImage
{
    public Guid Id { get; set; }

    public Guid ProductId { get; set; }

    public Guid ImageId { get; set; }

    public bool IsMainImage { get; set; }

    public virtual Image Image { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}
