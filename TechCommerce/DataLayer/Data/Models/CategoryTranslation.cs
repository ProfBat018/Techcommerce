using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;


public partial class CategoryTranslation
{
    public string CategoryName { get; set; } = null!;

    public string LanguageCode { get; set; } = null!;

    public string DisplayName { get; set; } = null!;

    public virtual Category CategoryNameNavigation { get; set; } = null!;
}
