using DemoGraphql.Api.Entities;
using DemoGraphql.Api.Services;

namespace DemoGraphql.Api.GraphQL.Queries;

public sealed class VehicleQueries
{
    public Task<IReadOnlyList<Vehicle>> GetVehiclesAsync(
        [Service] IVehicleService vehicleService,
        CancellationToken cancellationToken)
    {
        return vehicleService.GetVehiclesAsync(cancellationToken);
    }

    public Task<Vehicle?> GetVehicleByIdAsync(
        Guid id,
        [Service] IVehicleService vehicleService,
        CancellationToken cancellationToken)
    {
        return vehicleService.GetVehicleByIdAsync(id, cancellationToken);
    }
}
