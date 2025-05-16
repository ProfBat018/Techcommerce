public class CreateProductDTO
{
    public string ProductName { get; set; }

    public string Description { get; set; }

    public decimal Price { get; set; }

    public List<Guid> CategoryIds { get; set; }

    public IFormFileCollection? Images { get; set; } // локальные файлы

    public List<string>? SelectedBlobImages { get; set; } // blob-ссылки

    public string MainImageFileName { get; set; } // имя файла до загрузки или URL
}