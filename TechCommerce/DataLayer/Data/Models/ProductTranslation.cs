using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class ProductTranslation
{
    public Guid ProductId { get; set; }

    public string LanguageCode { get; set; } = null!;

    public string DisplayName { get; set; } = null!;

    public string Description { get; set; } = null!;

    public virtual Product Product { get; set; } = null!;
}
