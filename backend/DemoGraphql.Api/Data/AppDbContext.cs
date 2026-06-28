using DemoGraphql.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace DemoGraphql.Api.Data;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Vehicle> Vehicles => Set<Vehicle>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Vehicle>(entity =>
        {
            entity.ToTable("Vehicles");

            entity.HasKey(vehicle => vehicle.Id);

            entity.Property(vehicle => vehicle.PlateNo)
                .HasMaxLength(20)
                .IsRequired();

            entity.Property(vehicle => vehicle.DriverName)
                .HasMaxLength(255)
                .IsRequired();

            entity.Property(vehicle => vehicle.DeviceImei)
                .HasMaxLength(50)
                .IsRequired();

            entity.HasIndex(vehicle => vehicle.DeviceImei)
                .IsUnique();

            entity.Property(vehicle => vehicle.Status)
                .HasConversion<string>()
                .HasMaxLength(20)
                .IsRequired();

            entity.Property(vehicle => vehicle.CreatedAt)
                .IsRequired();
        });
    }
}
