import { useState } from "react";
import { crearReserva } from "../services/reservaService";

/**
 * Componente para registrar reservas
 */
function ReservaForm({ onReservaCreada }) {

    const [formData, setFormData] = useState({
        idCliente: "",
        checkInPrevisto: "",
        checkOutPrevisto: "",
        estado: "PENDIENTE"
    });

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // Maneja cambios en inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Enviar datos al backend
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje("");
        setError("");

        try {
            await crearReserva({
                ...formData,
                idCliente: Number(formData.idCliente)
            });

            setMensaje("Reserva guardada correctamente");

            setFormData({
                idCliente: "",
                checkInPrevisto: "",
                checkOutPrevisto: "",
                estado: "PENDIENTE"
            });

            onReservaCreada();

        } catch (err) {
            setError("Error: cliente no existe o datos inválidos");
        }
    };

    return (
        <div>
            <h2>Registrar Reserva</h2>

            {mensaje && <p style={{color: "green"}}>{mensaje}</p>}
            {error && <p style={{color: "red"}}>{error}</p>}

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="idCliente"
                    placeholder="ID Cliente"
                    value={formData.idCliente}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="checkInPrevisto"
                    value={formData.checkInPrevisto}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="checkOutPrevisto"
                    value={formData.checkOutPrevisto}
                    onChange={handleChange}
                    required
                />

                <select
                    name="estado"
                    value={formData.estado}
                    onChange={handleChange}
                >
                    <option value="PENDIENTE">PENDIENTE</option>
                    <option value="CONFIRMADA">CONFIRMADA</option>
                    <option value="CANCELADA">CANCELADA</option>
                </select>

                <button type="submit">Guardar</button>

            </form>
        </div>
    );
}

export default ReservaForm;