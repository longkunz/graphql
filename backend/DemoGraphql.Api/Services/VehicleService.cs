using DemoGraphql.Api.Common;
using DemoGraphql.Api.Data;
using DemoGraphql.Api.Entities;
using DemoGraphql.Api.GraphQL.Inputs;
using Microsoft.EntityFrameworkCore;

namespace DemoGraphql.Api.Services;

public sealed class VehicleService(AppDbContext dbContext, ILogger<VehicleService> logger) : IVehicleService
{
    public async Task<IReadOnlyList<Vehicle>> GetVehiclesAsync(CancellationToken cancellationToken)
    {
        return await dbContext.Vehicles
            .AsNoTracking()
            .OrderBy(vehicle => vehicle.PlateNo)
            .ToListAsync(cancellationToken);
    }

    public async Task<Vehicle?> GetVehicleByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return await dbContext.Vehicles
            .AsNoTracking()
            .FirstOrDefaultAsync(vehicle => vehicle.Id == id, cancellationToken);
    }

    public async Task<Vehicle> CreateVehicleAsync(CreateVehicleInput input, CancellationToken cancellationToken)
    {
        var plateNo = NormalizeRequired(input.PlateNo, nameof(input.PlateNo));
        var driverName = NormalizeRequired(input.DriverName, nameof(input.DriverName));
        var deviceImei = NormalizeRequired(input.DeviceImei, nameof(input.DeviceImei));

        var isDuplicated = await dbContext.Vehicles
            .AnyAsync(vehicle => vehicle.DeviceImei == deviceImei, cancellationToken);

        if (isDuplicated)
        {
            throw new VehicleDomainException(
                VehicleErrorCodes.DeviceImeiDuplicated,
                "Device IMEI already exists");
        }

        var vehicle = new Vehicle
        {
            Id = Guid.NewGuid(),
            PlateNo = plateNo,
            DriverName = driverName,
            DeviceImei = deviceImei,
            Status = VehicleStatus.Offline,
            CreatedAt = DateTimeOffset.UtcNow
        };

        dbContext.Vehicles.Add(vehicle);
        await SaveChangesAsync("create vehicle", cancellationToken);
        logger.LogInformation("Created vehicle {VehicleId} with IMEI {DeviceImei}", vehicle.Id, vehicle.DeviceImei);

        return vehicle;
    }

    public async Task<(Vehicle Vehicle, bool StatusChanged)> UpdateVehicleStatusAsync(
        UpdateVehicleStatusInput input,
        CancellationToken cancellationToken)
    {
        var vehicle = await dbContext.Vehicles
            .FirstOrDefaultAsync(vehicle => vehicle.Id == input.VehicleId, cancellationToken);

        if (vehicle is null)
        {
            throw new VehicleDomainException(VehicleErrorCodes.VehicleNotFound, "Vehicle not found");
        }

        if (vehicle.Status == input.Status)
        {
            return (vehicle, false);
        }

        vehicle.Status = input.Status;
        vehicle.UpdatedAt = DateTimeOffset.UtcNow;

        await SaveChangesAsync("update vehicle status", cancellationToken);
        logger.LogInformation("Updated vehicle {VehicleId} status to {Status}", vehicle.Id, vehicle.Status);

        return (vehicle, true);
    }

    public async Task<bool> DeleteVehicleAsync(Guid id, CancellationToken cancellationToken)
    {
        var vehicle = await dbContext.Vehicles.FirstOrDefaultAsync(vehicle => vehicle.Id == id, cancellationToken);

        if (vehicle is null)
        {
            throw new VehicleDomainException(VehicleErrorCodes.VehicleNotFound, "Vehicle not found");
        }

        dbContext.Vehicles.Remove(vehicle);
        await SaveChangesAsync("delete vehicle", cancellationToken);
        logger.LogInformation("Deleted vehicle {VehicleId}", id);

        return true;
    }

    private static string NormalizeRequired(string value, string fieldName)
    {
        var normalized = value.Trim();

        if (string.IsNullOrWhiteSpace(normalized))
        {
            throw new VehicleDomainException(
                VehicleErrorCodes.ValidationError,
                $"{fieldName} is required");
        }

        return normalized;
    }

    private async Task SaveChangesAsync(string operation, CancellationToken cancellationToken)
    {
        try
        {
            await dbContext.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateException exception)
        {
            logger.LogError(exception, "Database error while trying to {Operation}", operation);
            throw new VehicleDomainException(VehicleErrorCodes.DatabaseError, "Database error");
        }
    }
}
