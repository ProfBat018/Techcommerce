namespace TechCommerce.DTO.Response;

public record ProductResponseDTO(
    string Id,
    string DisplayName,
    string Description,
    decimal Price,
    string ImagePath,
    IEnumerable<CategoryDTO> Categories
);