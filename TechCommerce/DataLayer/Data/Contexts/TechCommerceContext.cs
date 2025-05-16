using System;
using System.Collections.Generic;
using DataLayer.Data.Models;
using Microsoft.EntityFrameworkCore;
using Attribute = DataLayer.Data.Models.Attribute;

namespace DataLayer.Data.Contexts;

public partial class TechContext : DbContext
{
    public TechContext()
    {
    }

    public TechContext(DbContextOptions<TechContext> options)
        : base(options)
    {
    }

    public DbSet<Attribute> Attributes { get; set; }

    public DbSet<AttributeValue> AttributeValues { get; set; }

    public DbSet<Category> Categories { get; set; }

    public DbSet<Image> Images { get; set; }

    public DbSet<Product> Products { get; set; }

    public DbSet<ProductImage> ProductImages { get; set; }
    public DbSet<ProductCategory> ProductCategories { get; set; }
    public DbSet<Warehouse> Warehouses { get; set; }
    public DbSet<Order> Orders { get; set; }
    

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Order>(entity =>
        {
            entity.ToTable("Orders");

            entity.HasKey(e => e.OrderId);

            entity.Property(e => e.OrderId)
                .IsRequired();

            entity.Property(e => e.OrderNumber)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(e => e.TrackingNumber)
                .HasMaxLength(100);

            entity.Property(e => e.Status)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(e => e.CreatedAt)
                .IsRequired();
        });
        
        modelBuilder.Entity<Attribute>(entity =>
        {
            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Name).HasMaxLength(255);
        });

        modelBuilder.Entity<AttributeValue>(entity =>
        {
            entity.HasKey(e => new { e.AttributeId, e.Value });

            entity.HasIndex(e => e.CategoryRef, "IX_AttributeValues_CategoryRef");

            entity.Property(e => e.Value).HasMaxLength(255);

            entity.HasOne(d => d.Attribute).WithMany(p => p.AttributeValues)
                .HasForeignKey(d => d.AttributeId)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.CategoryRefNavigation).WithMany(p => p.AttributeValues)
                .HasForeignKey(d => d.CategoryRef);
        });

        modelBuilder.Entity<Category>(entity =>
        {
            entity.HasKey(e => e.CategoryName);

            entity.HasIndex(e => e.CategoryNameRef, "IX_Categories_CategoryNameRef");

            entity.HasOne(d => d.CategoryNameRefNavigation).WithMany(p => p.InverseCategoryNameRefNavigation)
                .HasForeignKey(d => d.CategoryNameRef);

            entity.HasMany(d => d.AttributesRefs).WithMany(p => p.CategoryRefs)
                .UsingEntity<Dictionary<string, object>>(
                    "CategoryAttribute",
                    r => r.HasOne<Attribute>().WithMany().HasForeignKey("AttributesRef"),
                    l => l.HasOne<Category>().WithMany().HasForeignKey("CategoryRef"),
                    j =>
                    {
                        j.HasKey("CategoryRef", "AttributesRef");
                        j.ToTable("CategoryAttributes");
                        j.HasIndex(new[] { "AttributesRef" }, "IX_CategoryAttributes_AttributesRef");
                    });
        });

        modelBuilder.Entity<Image>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Images__3214EC07419EBDDD");

            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Url).HasMaxLength(500);
        });

        modelBuilder.Entity<Product>(entity =>
        {
            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Price).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.ProductName).HasMaxLength(255);
        });

        modelBuilder.Entity<ProductImage>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__ProductI__3214EC07DA6677B7");

            entity.Property(e => e.Id).ValueGeneratedNever();

            entity.HasOne(d => d.Image).WithMany(p => p.ProductImages)
                .HasForeignKey(d => d.ImageId)
                .HasConstraintName("FK_ProductImages_Images");

            entity.HasOne(d => d.Product).WithMany(p => p.ProductImages)
                .HasForeignKey(d => d.ProductId)
                .HasConstraintName("FK_ProductImages_Products");
        });

        modelBuilder.Entity<Warehouse>(entity =>
        {
            entity.HasKey(e => e.ProductId);

            entity.Property(e => e.ProductId).ValueGeneratedNever();

            entity.HasOne(d => d.Product).WithOne(p => p.Warehouse).HasForeignKey<Warehouse>(d => d.ProductId);
        });

        modelBuilder.Entity<ProductCategory>(entity =>
        {
            entity.HasKey(e => new { e.CategoryRef, e.ProductRef });

            entity.HasIndex(e => e.ProductRef, "IX_ProductCategories_ProductRef");


            entity.HasOne(d => d.CategoryRefNavigation).WithMany(c => c.ProductCategories)
                .HasForeignKey(d => d.CategoryRef)
                .OnDelete(DeleteBehavior.ClientSetNull);

            entity.HasOne(d => d.ProductRefNavigation).WithMany(p => p.ProductCategories)
                .HasForeignKey(d => d.ProductRef);
        });
        
        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}