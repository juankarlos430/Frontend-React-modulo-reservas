/**
 * Componente para mostrar reservas
 */
function ReservaList({ reservas }) {
    return (
        <div>
            <h2>Lista de Reservas</h2>

            <table border="1">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Cliente</th>
                    <th>Check-in</th>
                    <th>Check-out</th>
                    <th>Estado</th>
                </tr>
                </thead>
                <tbody>
                {reservas.map((r) => (
                    <tr key={r.idReserva}>
                        <td>{r.idReserva}</td>
                        <td>{r.idCliente}</td>
                        <td>{r.checkInPrevisto}</td>
                        <td>{r.checkOutPrevisto}</td>
                        <td>{r.estado}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default ReservaList;