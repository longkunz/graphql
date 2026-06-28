using DemoGraphql.Api.Entities;
using DemoGraphql.Api.GraphQL.Inputs;

namespace DemoGraphql.Api.Services;

public interface IVehicleService
{
    Task<IReadOnlyList<Vehicle>> GetVehiclesAsync(CancellationToken cancellationToken);

    Task<Vehicle?> GetVehicleByIdAsync(Guid id, CancellationToken cancellationToken);

    Task<Vehicle> CreateVehicleAsync(CreateVehicleInput input, CancellationToken cancellationToken);

    Task<(Vehicle Vehicle, bool StatusChanged)> UpdateVehicleStatusAsync(
        UpdateVehicleStatusInput input,
        CancellationToken cancellationToken);

    Task<bool> DeleteVehicleAsync(Guid id, CancellationToken cancellationToken);
}
