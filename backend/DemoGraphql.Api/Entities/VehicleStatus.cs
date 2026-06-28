using HotChocolate;

namespace DemoGraphql.Api.Entities;

public enum VehicleStatus
{
    [GraphQLName("Offline")]
    Offline,

    [GraphQLName("Online")]
    Online,

    [GraphQLName("Moving")]
    Moving,

    [GraphQLName("Stopped")]
    Stopped
}
