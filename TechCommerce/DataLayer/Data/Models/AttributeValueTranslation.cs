using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class AttributeValueTranslation
{
    public Guid AttributeId { get; set; }

    public string ValueOriginal { get; set; } = null!;

    public string LanguageCode { get; set; } = null!;

    public string DisplayValue { get; set; } = null!;
}
