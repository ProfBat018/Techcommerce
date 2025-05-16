using Humanizer;

namespace DataLayer.Data.Models;

public class Order
{
    public Guid OrderId { get; set; } = Guid.NewGuid();
    public string OrderNumber { get; set; }
    public string? TrackingNumber { get; set; }
    public string Status { get; set; } = TrackingStatuses.OrderCreated.Humanize();
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}