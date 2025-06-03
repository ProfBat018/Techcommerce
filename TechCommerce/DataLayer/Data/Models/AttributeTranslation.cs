using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class AttributeTranslation
{
    public Guid AttributeId { get; set; }

    public string LanguageCode { get; set; } = null!;

    public string DisplayName { get; set; } = null!;

    public virtual Attribute Attribute { get; set; } = null!;
}
