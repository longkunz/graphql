using DemoGraphql.Api.Data;
using DemoGraphql.Api.GraphQL.Mutations;
using DemoGraphql.Api.GraphQL.Queries;
using DemoGraphql.Api.GraphQL.Subscriptions;
using DemoGraphql.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularDev", policy =>
    {
        policy
            .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddDbContext<AppDbContext>(options =>
{
    var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
    options.UseNpgsql(connectionString);
});

builder.Services.AddScoped<IVehicleService, VehicleService>();

builder.Services
    .AddGraphQLServer()
    .AddQueryType<VehicleQueries>()
    .AddMutationType<VehicleMutations>()
    .AddSubscriptionType<VehicleSubscriptions>()
    .AddInMemorySubscriptions();

var app = builder.Build();

app.UseCors("AngularDev");
app.UseWebSockets();
app.MapGraphQL("/graphql");

await using (var scope = app.Services.CreateAsyncScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await DbInitializer.InitializeAsync(dbContext);
}

app.Run();
