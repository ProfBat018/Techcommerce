namespace TechCommerce.DTO.Response;

public class CategoryResponseDTO
{
     public string CategoryName { get; set; } = default!;        // ключ
     public string? ParentCategoryName { get; set; }             // ключ родителя или null
     public string DisplayName { get; set; } = default!;         // локализованное название
}
