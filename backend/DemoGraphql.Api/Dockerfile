FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY backend/DemoGraphql.Api/DemoGraphql.Api.csproj backend/DemoGraphql.Api/
RUN dotnet restore backend/DemoGraphql.Api/DemoGraphql.Api.csproj

COPY backend/DemoGraphql.Api/ backend/DemoGraphql.Api/
RUN dotnet publish backend/DemoGraphql.Api/DemoGraphql.Api.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 5000
ENTRYPOINT ["dotnet", "DemoGraphql.Api.dll"]
