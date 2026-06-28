using DemoGraphql.Api.Common;
using DemoGraphql.Api.Entities;
using DemoGraphql.Api.GraphQL.Inputs;
using DemoGraphql.Api.GraphQL.Subscriptions;
using DemoGraphql.Api.Services;
using HotChocolate.Subscriptions;

namespace DemoGraphql.Api.GraphQL.Mutations;

public sealed class VehicleMutations
{
    public async Task<Vehicle> CreateVehicleAsync(
        CreateVehicleInput input,
        [Service] IVehicleService vehicleService,
        CancellationToken cancellationToken)
    {
        try
        {
            return await vehicleService.CreateVehicleAsync(input, cancellationToken);
        }
        catch (VehicleDomainException exception)
        {
            throw GraphQlErrors.FromDomain(exception);
        }
    }

    public async Task<Vehicle> UpdateVehicleStatusAsync(
        UpdateVehicleStatusInput input,
        [Service] IVehicleService vehicleService,
        [Service] ITopicEventSender eventSender,
        CancellationToken cancellationToken)
    {
        try
        {
            var result = await vehicleService.UpdateVehicleStatusAsync(input, cancellationToken);

            if (result.StatusChanged)
            {
                await eventSender.SendAsync(
                    VehicleSubscriptions.VehicleStatusChangedTopic,
                    result.Vehicle,
                    cancellationToken);
            }

            return result.Vehicle;
        }
        catch (VehicleDomainException exception)
        {
            throw GraphQlErrors.FromDomain(exception);
        }
    }

    public async Task<bool> DeleteVehicleAsync(
        Guid id,
        [Service] IVehicleService vehicleService,
        CancellationToken cancellationToken)
    {
        try
        {
            return await vehicleService.DeleteVehicleAsync(id, cancellationToken);
        }
        catch (VehicleDomainException exception)
        {
            throw GraphQlErrors.FromDomain(exception);
        }
    }
}
