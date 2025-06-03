
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

let connection: HubConnection | null = null;

export function getCategoryHubConnection(): HubConnection {
  if (connection) {
    return connection;
  }

  connection = new HubConnectionBuilder()
    .withUrl('http://localhost:5002/hubs/categories', {
    })
    .withAutomaticReconnect()
    .configureLogging(LogLevel.Warning) // логирование (можно Info/Debug для отладки)
    .build();

  return connection;
}
