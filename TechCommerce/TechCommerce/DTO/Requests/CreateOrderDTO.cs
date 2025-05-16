namespace TechCommerce.DTO.Requests;

public record CreateOrderDTO(string userId, string[] productIds, string? address, string? phoneNumber);
