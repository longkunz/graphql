using HotChocolate;

namespace DemoGraphql.Api.Common;

public static class GraphQlErrors
{
    public static GraphQLException FromDomain(VehicleDomainException exception)
    {
        return new GraphQLException(
            ErrorBuilder
                .New()
                .SetMessage(exception.Message)
                .SetCode(exception.Code)
                .Build());
    }
}
