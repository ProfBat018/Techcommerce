namespace TechCommerce.Services.Interfaces;

public interface ITranslationService
{
    Task<string> GetTranslationAsync(string key);
}
