namespace DataLayer.Data.Models;


public class ProductCategory
{
    public string CategoryRef { get; set; } = null!;
    public Guid ProductRef { get; set; }
    public virtual Category? Category { get; set; }
    public virtual Product? Product { get; set; }
}