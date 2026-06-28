namespace DemoGraphql.Api.Entities;

public sealed class Vehicle
{
    public Guid Id { get; set; }

    public string PlateNo { get; set; } = string.Empty;

    public string DriverName { get; set; } = string.Empty;

    public string DeviceImei { get; set; } = string.Empty;

    public VehicleStatus Status { get; set; }

    public DateTimeOffset CreatedAt { get; set; }

    public DateTimeOffset? UpdatedAt { get; set; }
}
