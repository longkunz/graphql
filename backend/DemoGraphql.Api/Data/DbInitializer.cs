using DemoGraphql.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace DemoGraphql.Api.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(AppDbContext dbContext, CancellationToken cancellationToken = default)
    {
        await dbContext.Database.MigrateAsync(cancellationToken);

        if (await dbContext.Vehicles.AnyAsync(cancellationToken))
        {
            return;
        }

        var now = DateTimeOffset.UtcNow;

        dbContext.Vehicles.AddRange(
            new Vehicle
            {
                Id = Guid.NewGuid(),
                PlateNo = "51A-12345",
                DriverName = "Nguyen Van A",
                DeviceImei = "864000000001",
                Status = VehicleStatus.Online,
                CreatedAt = now
            },
            new Vehicle
            {
                Id = Guid.NewGuid(),
                PlateNo = "51B-67890",
                DriverName = "Tran Van B",
                DeviceImei = "864000000002",
                Status = VehicleStatus.Offline,
                CreatedAt = now
            },
            new Vehicle
            {
                Id = Guid.NewGuid(),
                PlateNo = "51C-24680",
                DriverName = "Le Van C",
                DeviceImei = "864000000003",
                Status = VehicleStatus.Moving,
                CreatedAt = now
            });

        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
