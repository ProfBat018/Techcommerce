namespace TechCommerce.DTO.Response;

public record ShortProductResponseDTO(
    string Id,
    string DisplayName,
    decimal Price,
    string ImagePath
);
