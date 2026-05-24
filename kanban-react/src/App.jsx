import { useEffect } from "react";
import Column from "./components/Column";
import NewTaskForm from "./components/NewTaskForm";
import UserProfile from "./components/UserProfile"; 
import { useAuth } from "./AuthContext"; 

function App() { 
  const estiloTablero = {
    display: "flex",
    gap: "8px",
  };

  const { user, iniciarSesion } = useAuth(); 

  useEffect(() => {
    if (user) return; 

    if (document.getElementById("google-identity")) return;

    const script = document.createElement("script");
    script.id = "google-identity";             
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: manejarCredencial,
      });

      // 1. Esto lanza el One Tap (ventana flotante)
      window.google.accounts.id.prompt();

      // NUEVO: 2. Esto dibuja el botón estándar en el div que creamos abajo
      const botonContainer = document.getElementById("btn-google-login");
      if (botonContainer) {
        window.google.accounts.id.renderButton(
          botonContainer,
          { theme: "outline", size: "large", type: "standard" } 
        );
      }
    };

    function manejarCredencial(respuesta) {
      iniciarSesion(respuesta.credential);
    }

    return () => {
      // Limpieza
    };
  }, [user, iniciarSesion]);

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "16px" }}>
      <h1>Gestor de Tareas (Kanban)</h1>

      <UserProfile /> 

      {!user ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            backgroundColor: "#f3f3f3",
            borderRadius: "4px",
          }}
        >
          <p>Por favor, inicia sesión con Google para usar el tablero.</p>
          
          {/* NUEVO: Contenedor para el botón estándar de Google */}
          <div 
            id="btn-google-login" 
            style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
          ></div>

        </div>
      ) : (
        <>
          <NewTaskForm /> 
          <div style={estiloTablero}> 
            <Column title="Pendientes" status="pendiente" />
            <Column title="En Progreso" status="en-progreso" />
            <Column title="Completadas" status="completada" />
          </div>
        </>
      )}
    </div>
  );
}

export default App;