// Configuracion publica de la pagina de etiquetado.
// La URL y la clave "publishable/anon" de Supabase pueden ir en el navegador:
// las tablas estan cerradas y solo se entra por funciones que piden el codigo del grupo.
// NUNCA poner aqui la clave service_role / secret.
window.ETQ_CONFIG = {
  supabaseUrl: "http://127.0.0.1:8010",      // se cambia por la URL del proyecto Supabase nuevo
  supabaseAnonKey: "prueba-local"
};
