import { MongoClient, Db } from 'mongodb';

// Variable global para cachear la conexión del cliente MongoDB
// Esto previene múltiples conexiones durante el desarrollo con hot-reloading
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

/**
 * Conecta a MongoDB y retorna el cliente y la base de datos
 * Implementa caching para evitar múltiples conexiones en desarrollo
 * 
 * @param uri - URI de conexión de MongoDB desde variables de entorno
 * @param dbName - Nombre de la base de datos
 * @returns Objeto con el cliente y la base de datos conectados
 * @throws Error si la URI de MongoDB no está definida o la conexión falla
 */
export async function connectToDatabase(uri: string, dbName: string): Promise<{ client: MongoClient; db: Db }> {
  // Verificar que la URI de MongoDB esté definida
  if (!uri) {
    throw new Error('MongoDB URI is not defined in environment variables');
  }

  // Si ya existe una conexión cacheada, retornarla
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // Crear nueva instancia del cliente MongoDB con opciones de configuración
  const client = new MongoClient(uri, {
    maxPoolSize: 10, // Máximo de conexiones en el pool
    serverSelectionTimeoutMS: 5000, // Timeout para selección de servidor
    socketTimeoutMS: 45000, // Timeout para operaciones de socket
  });

  try {
    // Establecer conexión con el servidor
    await client.connect();
    
    // Obtener referencia a la base de datos
    const db: Db = client.db(dbName);

    // Cachear el cliente y la base de datos para reuso posterior
    cachedClient = client;
    cachedDb = db;

    return { client, db };
  } catch (error) {
    // Lanzar error con contexto si la conexión falla
    throw new Error(`Failed to connect to MongoDB: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Cierra la conexión cacheada de MongoDB
 * Útil para pruebas o limpieza de recursos
 */
export async function closeDatabaseConnection(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
  }
}
