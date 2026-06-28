namespace DemoGraphql.Api.Common;

public sealed class VehicleDomainException(string code, string message) : Exception(message)
{
    public string Code { get; } = code;
}
