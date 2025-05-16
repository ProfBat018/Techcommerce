namespace TechCommerce.DTO.Response;

public record ShortProductResponseDTO(  string id,
    string productName, 
    string productDescription, 
    decimal price, 
    string? imagePath);