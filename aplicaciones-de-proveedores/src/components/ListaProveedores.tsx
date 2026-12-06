
import type { Proveedor } from '../types/Proveedor';

interface Props {
  proveedores: Proveedor[];
  editarProveedor: (proveedor: Proveedor) => void;
  eliminarProveedor: (id: number) => void;
}

export default function ListaProveedores({
  proveedores,
  editarProveedor,
  eliminarProveedor
}: Props) {

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5">
        Lista de proveedores
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">Nombre</th>
              <th className="p-3">Contacto</th>
              <th className="p-3">Dirección</th>
              <th className="p-3">Teléfono</th>
              <th className="p-3">Correo</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {proveedores.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-6 text-gray-500">
                  No hay proveedores registrados.
                </td>
              </tr>
            ) : (
              proveedores.map(proveedor => (
                <tr key={proveedor.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{proveedor.nombre}</td>
                  <td className="p-3">{proveedor.contacto}</td>
                  <td className="p-3">{proveedor.direccion}</td>
                  <td className="p-3">{proveedor.telefono}</td>
                  <td className="p-3">{proveedor.correo}</td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => editarProveedor(proveedor)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => eliminarProveedor(proveedor.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
