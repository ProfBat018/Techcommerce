using Microsoft.EntityFrameworkCore.Storage.ValueConversion.Internal;

namespace TechCommerce.DTO.Elastic;

public record ProductElasticDTO(string id, string productName, string imagePath, decimal price);
