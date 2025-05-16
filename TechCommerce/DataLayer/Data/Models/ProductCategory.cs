namespace DataLayer.Data.Models;

public class ProductCategory
{
    public string CategoryRef { get; set; }
    public Guid ProductRef { get; set; }
    
    public Product ProductRefNavigation { get; set; }
    public Category CategoryRefNavigation { get; set; }
}