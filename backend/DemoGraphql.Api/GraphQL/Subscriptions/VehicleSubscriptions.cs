using DemoGraphql.Api.Entities;

namespace DemoGraphql.Api.GraphQL.Subscriptions;

public sealed class VehicleSubscriptions
{
    public const string VehicleStatusChangedTopic = "VehicleStatusChanged";

    [Subscribe]
    [Topic(VehicleStatusChangedTopic)]
    public Vehicle VehicleStatusChanged([EventMessage] Vehicle vehicle)
    {
        return vehicle;
    }
}
