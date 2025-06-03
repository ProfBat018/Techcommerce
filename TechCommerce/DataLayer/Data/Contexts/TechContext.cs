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

    public virtual DbSet<Attribute> Attributes { get; set; }

    public virtual DbSet<AttributeTranslation> AttributeTranslations { get; set; }

    public virtual DbSet<AttributeValue> AttributeValues { get; set; }

    public virtual DbSet<AttributeValueTranslation> AttributeValueTranslations { get; set; }
    public virtual DbSet<ProductCategory> ProductCategories { get; set; }

    public virtual DbSet<Category> Categories { get; set; }

    public virtual DbSet<CategoryTranslation> CategoryTranslations { get; set; }

    public virtual DbSet<Image> Images { get; set; }

    public virtual DbSet<Order> Orders { get; set; }

    public virtual DbSet<Product> Products { get; set; }

    public virtual DbSet<ProductImage> ProductImages { get; set; }

    public virtual DbSet<ProductTranslation> ProductTranslations { get; set; }

    public virtual DbSet<Warehouse> Warehouses { get; set; }


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Attribute>(entity =>
        {
            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Name).HasMaxLength(255);
        });

        modelBuilder.Entity<AttributeTranslation>(entity =>
        {
            entity.HasKey(e => new { e.AttributeId, e.LanguageCode });

            entity.Property(e => e.LanguageCode).HasMaxLength(5);
            entity.Property(e => e.DisplayName).HasMaxLength(255);

            entity.HasOne(d => d.Attribute).WithMany(p => p.AttributeTranslations).HasForeignKey(d => d.AttributeId);
        });

        modelBuilder.Entity<AttributeValue>(entity =>
        {
            entity.HasKey(e => new { e.AttributeId, e.Value, e.CategoryRef });

            entity.HasIndex(e => e.CategoryRef, "IX_AttributeValues_CategoryRef");

            entity.Property(e => e.Value).HasMaxLength(255);

            entity.HasOne(d => d.Attribute).WithMany(p => p.AttributeValues).HasForeignKey(d => d.AttributeId);

            entity.HasOne(d => d.CategoryRefNavigation).WithMany(p => p.AttributeValues).HasForeignKey(d => d.CategoryRef);
        });

        modelBuilder.Entity<AttributeValueTranslation>(entity =>
        {
            entity.HasKey(e => new { e.AttributeId, e.ValueOriginal, e.LanguageCode });

            entity.Property(e => e.ValueOriginal).HasMaxLength(255);
            entity.Property(e => e.LanguageCode).HasMaxLength(5);
            entity.Property(e => e.DisplayValue).HasMaxLength(255);
        });

        modelBuilder.Entity<Category>(entity =>
        {
            entity.HasKey(e => e.CategoryName);

            entity.Property(e => e.CategoryNameRef).HasMaxLength(450);

            entity.HasOne(d => d.CategoryNameRefNavigation).WithMany(p => p.InverseCategoryNameRefNavigation).HasForeignKey(d => d.CategoryNameRef);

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

            // entity.HasMany(d => d.).WithMany(p => p.CategoryRefs)
            //     .UsingEntity<Dictionary<string, object>>(
            //         "ProductCategory",
            //         r => r.HasOne<Product>().WithMany().HasForeignKey("ProductRef"),
            //         l => l.HasOne<Category>().WithMany().HasForeignKey("CategoryRef"),
            //         j =>
            //         {
            //             j.HasKey("CategoryRef", "ProductRef");
            //             j.ToTable("ProductCategories");
            //             j.HasIndex(new[] { "ProductRef" }, "IX_ProductCategories_ProductRef");
            //         });
        });

        
        modelBuilder.Entity<CategoryTranslation>(entity =>
        {
            entity.HasKey(e => new { e.CategoryName, e.LanguageCode });

            entity.Property(e => e.LanguageCode).HasMaxLength(5);
            entity.Property(e => e.DisplayName).HasMaxLength(255);

            entity.HasOne(d => d.CategoryNameNavigation).WithMany(p => p.CategoryTranslations).HasForeignKey(d => d.CategoryName);
        });
        
        

        modelBuilder.Entity<Image>(entity =>
        {
            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Url).HasMaxLength(500);
        });
        modelBuilder.Entity<ProductCategory>(entity =>
        {
            // 1. Задаём имя таблицы (если оно отличается от имени DbSet)
            entity.ToTable("ProductCategories");

            // 2. Композитный первичный ключ: (CategoryRef, ProductRef)
            entity.HasKey(pc => new { pc.CategoryRef, pc.ProductRef });

            // 3. Настраиваем колонку CategoryRef
            entity.Property(pc => pc.CategoryRef)
                .HasColumnName("CategoryRef")
                .HasMaxLength(450)    // nvarchar(450)
                .IsRequired();

            // 4. Настраиваем колонку ProductRef
            entity.Property(pc => pc.ProductRef)
                .HasColumnName("ProductRef")
                .IsRequired();

            // 5. Конфигурация связи с таблицей Categories:
            //    ProductCategory.CategoryRef → Categories.CategoryName, on delete cascade
            entity.HasOne(pc => pc.Category)
                .WithMany(c => c.ProductCategories)
                .HasForeignKey(pc => pc.CategoryRef)
                .OnDelete(DeleteBehavior.Cascade);

            // 6. Конфигурация связи с таблицей Products:
            //    ProductCategory.ProductRef → Products.Id, on delete cascade
            entity.HasOne(pc => pc.Product)
                .WithMany(p => p.ProductCategories)
                .HasForeignKey(pc => pc.ProductRef)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Order>(entity =>
        {
            entity.Property(e => e.OrderId).ValueGeneratedNever();
            entity.Property(e => e.OrderNumber).HasMaxLength(100);
            entity.Property(e => e.Status).HasMaxLength(100);
            entity.Property(e => e.TrackingNumber).HasMaxLength(100);
        });

        modelBuilder.Entity<Product>(entity =>
        {
            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Price).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.ProductName).HasMaxLength(255);
        });

        modelBuilder.Entity<ProductImage>(entity =>
        {
            entity.HasIndex(e => e.ImageId, "IX_ProductImages_ImageId");

            entity.HasIndex(e => e.ProductId, "IX_ProductImages_ProductId");

            entity.Property(e => e.Id).ValueGeneratedNever();

            entity.HasOne(d => d.Image).WithMany(p => p.ProductImages).HasForeignKey(d => d.ImageId);

            entity.HasOne(d => d.Product).WithMany(p => p.ProductImages).HasForeignKey(d => d.ProductId);
        });

        modelBuilder.Entity<ProductTranslation>(entity =>
        {
            entity.HasKey(e => new { e.ProductId, e.LanguageCode });

            entity.Property(e => e.LanguageCode).HasMaxLength(5);
            entity.Property(e => e.DisplayName).HasMaxLength(255);

            entity.HasOne(d => d.Product).WithMany(p => p.ProductTranslations).HasForeignKey(d => d.ProductId);
        });

        modelBuilder.Entity<Warehouse>(entity =>
        {
            entity.HasKey(e => e.ProductId);

            entity.Property(e => e.ProductId).ValueGeneratedNever();

            entity.HasOne(d => d.Product).WithOne(p => p.Warehouse).HasForeignKey<Warehouse>(d => d.ProductId);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
