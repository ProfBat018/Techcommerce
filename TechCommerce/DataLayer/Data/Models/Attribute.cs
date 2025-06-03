using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class Attribute
{
    public Guid Id { get; set; }

    public string Name { get; set; } = null!;

    public virtual ICollection<AttributeTranslation> AttributeTranslations { get; set; } = new List<AttributeTranslation>();

    public virtual ICollection<AttributeValue> AttributeValues { get; set; } = new List<AttributeValue>();

    public virtual ICollection<Category> CategoryRefs { get; set; } = new List<Category>();
}
