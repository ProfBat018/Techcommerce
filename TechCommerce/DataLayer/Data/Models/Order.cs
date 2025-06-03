using System;
using System.Collections.Generic;

namespace DataLayer.Data.Models;

public partial class Order
{
    public Guid OrderId { get; set; }

    public string OrderNumber { get; set; } = null!;

    public string? TrackingNumber { get; set; }

    public string Status { get; set; } = null!;

    public DateTime CreatedAt { get; set; }
}
