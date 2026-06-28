namespace DemoGraphql.Api.GraphQL.Inputs;

public sealed record CreateVehicleInput(
    string PlateNo,
    string DriverName,
    string DeviceImei);
