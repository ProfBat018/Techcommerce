using System.Net;
using Newtonsoft.Json;
using TechCommerce.DTO.Response;


namespace ControllerFirst.Shared;

public class GlobalExceptionMiddleware : IMiddleware
{
    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }
    
    private async Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        var errorRes = Result<string>.Error(exception.Message, "Internal server error");
        
        var result = JsonConvert.SerializeObject(errorRes);
        context.Response.ContentType = "application/json";

        await context.Response.WriteAsync(result);
    }
}