namespace TechCommerce.DTO.Requests;


public record UpdateProductDTO(
    string id, 
    string productName, 
    string description, 
    decimal price, 
    int count,
    string? imagePath, 
    IFormFile? image);