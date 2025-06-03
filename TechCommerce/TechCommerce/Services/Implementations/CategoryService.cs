using System.Collections;
using System.Globalization;
using DataLayer.Data.Contexts;
using DataLayer.Data.Models;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

using TechCommerce.DTO.Requests;
using TechCommerce.DTO.Response;
using TechCommerce.Hubs;
using TechCommerce.Services.Interfaces;


namespace TechCommerce.Services.Implementations;
public class CategoryService : ICategoryService
{
    private readonly TechContext _context;
    private readonly IHubContext<NotificationHub> _hubContext;
    
    public CategoryService(TechContext context, IHubContext<NotificationHub> hubContext)
    {
        _context = context;
        _hubContext = hubContext;
    }

    public async Task<CategoryResponseDTO> CreateCategoryAsync(CreateCategoryDTO dto)
    {
        var newCategory = new Category
        {
            CategoryName = dto.name,
            CategoryNameRef = dto.parentName
        };

        _context.Categories.Add(newCategory);
        await _context.SaveChangesAsync();

      
        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;

      
        var translation = await _context.CategoryTranslations
            .AsNoTracking()
            .FirstOrDefaultAsync(ct =>
                ct.CategoryName == newCategory.CategoryName &&
                ct.LanguageCode == languageCode);

        var displayName = translation != null
            ? translation.DisplayName
            : newCategory.CategoryName; 

        return new CategoryResponseDTO
        {
            CategoryName = newCategory.CategoryName,
            ParentCategoryName = newCategory.CategoryNameRef,
            DisplayName = displayName
        };
    }

    public async Task<CategoryResponseDTO> GetCategoryAsync(string name)
    {
        var category = await _context.Categories
            .AsNoTracking()
            .FirstOrDefaultAsync(c => c.CategoryName == name);

        if (category == null)
        {
            throw new Exception("There is no category with this name");
        }

    
        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;

        var translation = await _context.CategoryTranslations
            .AsNoTracking()
            .FirstOrDefaultAsync(ct =>
                ct.CategoryName == category.CategoryName &&
                ct.LanguageCode == languageCode);

        var displayName = translation != null
            ? translation.DisplayName
            : category.CategoryName;  

        return new CategoryResponseDTO
        {
            CategoryName = category.CategoryName,
            ParentCategoryName = category.CategoryNameRef,
            DisplayName = displayName
        };
    }

    public async Task<IEnumerable<CategoryResponseDTO>> GetCategoriesAsync(int page = 1, int pageSize = 20)
    {
        var raw = await _context.Categories
            .AsNoTracking()
            .OrderBy(c => c.CategoryName)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(c => new
            {
                c.CategoryName,
                c.CategoryNameRef
            })
            .ToListAsync();

        var names = raw.Select(x => x.CategoryName).ToList();

        var languageCode = CultureInfo.CurrentCulture.TwoLetterISOLanguageName;

        var translations = await _context.CategoryTranslations
            .AsNoTracking()
            .Where(ct => names.Contains(ct.CategoryName) && ct.LanguageCode == languageCode)
            .ToListAsync();

        var result = raw.Select(c =>
        {
            var tr = translations.FirstOrDefault(t => t.CategoryName == c.CategoryName);
            var displayName = tr != null ? tr.DisplayName : c.CategoryName;

            return new CategoryResponseDTO
            {
                CategoryName = c.CategoryName,
                ParentCategoryName = c.CategoryNameRef,
                DisplayName = displayName
            };
        })
        .ToList();

        return result;
    }

    public Task<CategoryResponseDTO> DeleteCategoryAsync(string name)
    {
        var category = _context.Categories
            .FirstOrDefault(c => c.CategoryName == name);
        if (category == null)
            throw new Exception("There is no category with this name");
        
        _context.Categories.Remove(category);
        _context.SaveChanges();
        
        _hubContext.Clients.All.SendAsync("CategoryDeleted", name);
        
        return Task.FromResult(new CategoryResponseDTO
        {
            CategoryName = category.CategoryName,
            ParentCategoryName = category.CategoryNameRef,
            DisplayName = category.CategoryName // возвращаем ключ как название
        });
    }
}