namespace TechCommerce.DTO.Response;

public record ProductResponseDTO(
    string id,
    string productName, 
    string productDescription, 
    decimal price, 
    List<string> categories,
    string? imagePath);
    
    