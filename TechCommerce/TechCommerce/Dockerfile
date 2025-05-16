FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src


COPY ["TechCommerce/TechCommerce.csproj", "TechCommerce/"]
COPY ["DataLayer/DataLayer.csproj", "DataLayer/"]


RUN dotnet restore "TechCommerce/TechCommerce.csproj"


COPY . .


WORKDIR "/src/TechCommerce"


RUN dotnet build "TechCommerce.csproj" -c $BUILD_CONFIGURATION -o /app/build

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "TechCommerce.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "TechCommerce.dll"]