using Microsoft.AspNetCore.SignalR;

namespace TechCommerce.Hubs;

public class CategoriesHub : Hub
{
    // Метод, который будет вызываться клиентом при подключении (необязательно переопределять)
    public override async Task OnConnectedAsync()
    {
        await base.OnConnectedAsync();
    }

    // Аналогично, если нужно обрабатывать отключение
    public override async Task OnDisconnectedAsync(Exception exception)
    {
        await base.OnDisconnectedAsync(exception);
    }

    // При необходимости, можно добавить серверные методы, 
    // которые фронтенд сам может вызывать, но пока нам достаточно использовать только вызов клиентских методов.
}