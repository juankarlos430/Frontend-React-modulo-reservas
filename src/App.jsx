import { useEffect, useState } from "react";
import ReservaForm from "./components/ReservaForm";
import ReservaList from "./components/ReservaList";
import { obtenerReservas } from "./services/reservaService";

function App() {

    const [reservas, setReservas] = useState([]);

    const cargarReservas = async () => {
        try {
            const data = await obtenerReservas();
            setReservas(data);
        } catch (error) {
            console.error("Error cargando reservas", error);
        }
    };

    useEffect(() => {
        cargarReservas();
    }, []);

    return (
        <div>
            <h1>La Rukita Frontend</h1>

            <ReservaForm onReservaCreada={cargarReservas} />

            <ReservaList reservas={reservas} />
        </div>
    );
}

export default App;