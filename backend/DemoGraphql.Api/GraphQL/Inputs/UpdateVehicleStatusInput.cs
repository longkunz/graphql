using DemoGraphql.Api.Entities;

namespace DemoGraphql.Api.GraphQL.Inputs;

public sealed record UpdateVehicleStatusInput(
    Guid VehicleId,
    VehicleStatus Status);
