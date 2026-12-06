
import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

import type { Proveedor } from './types/Proveedor';
import FormularioProveedor from './components/FormularioProveedor';
import ListaProveedores from './components/ListaProveedores';

function App() {

  const [proveedores, setProveedores] = useState<Proveedor[]>(() => {
    const datos = localStorage.getItem('proveedores');

    return datos ? JSON.parse(datos) : [];
  });

  const [proveedorEditar, setProveedorEditar] =
    useState<Proveedor | null>(null);

  // Guardar información en Local Storage
  useEffect(() => {
    localStorage.setItem('proveedores', JSON.stringify(proveedores));
  }, [proveedores]);

  // Crear o actualizar proveedor
  function guardarProveedor(datos: Omit<Proveedor, 'id'>) {

    if (proveedorEditar) {

      setProveedores(prev =>
        prev.map(proveedor =>
          proveedor.id === proveedorEditar.id
            ? { ...datos, id: proveedorEditar.id }
            : proveedor
        )
      );

      setProveedorEditar(null);

      Swal.fire({
        icon: 'success',
        title: 'Proveedor actualizado',
        text: 'Los datos se actualizaron correctamente.',
        confirmButtonColor: '#2563eb'
      });

    } else {

      const nuevoProveedor: Proveedor = {
        ...datos,
        id: Date.now()
      };

      setProveedores(prev => [...prev, nuevoProveedor]);

      Swal.fire({
        icon: 'success',
        title: 'Proveedor registrado',
        text: 'El proveedor se guardó correctamente.',
        confirmButtonColor: '#2563eb'
      });
    }
  }

  // Seleccionar proveedor para editar
  function editarProveedor(proveedor: Proveedor) {
    setProveedorEditar(proveedor);
  }

  // Cancelar edición
  function cancelarEdicion() {
    setProveedorEditar(null);
  }

  // Eliminar proveedor
  async function eliminarProveedor(id: number) {

    const resultado = await Swal.fire({
      title: '¿Eliminar proveedor?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (resultado.isConfirmed) {

      setProveedores(prev =>
        prev.filter(proveedor => proveedor.id !== id)
      );

      if (proveedorEditar?.id === id) {
        setProveedorEditar(null);
      }

      Swal.fire({
        icon: 'success',
        title: 'Proveedor eliminado',
        text: 'El proveedor se eliminó correctamente.',
        confirmButtonColor: '#2563eb'
      });
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="bg-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold">
            Sistema de Control de Proveedores
          </h1>

          <p className="text-blue-100 mt-2">
            Administración y gestión de proveedores
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

          <div className="bg-white p-5 rounded-xl shadow">
            <p className="text-gray-500">Total de proveedores</p>
            <h2 className="text-3xl font-bold text-blue-700">
              {proveedores.length}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p className="text-gray-500">Sistema</p>
            <h2 className="text-xl font-bold text-green-600">
              Activo
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p className="text-gray-500">Almacenamiento</p>
            <h2 className="text-xl font-bold text-purple-600">
              Local Storage
            </h2>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-1">
            <FormularioProveedor
              proveedorEditar={proveedorEditar}
              guardarProveedor={guardarProveedor}
              cancelarEdicion={cancelarEdicion}
            />
          </div>

          <div className="lg:col-span-2">
            <ListaProveedores
              proveedores={proveedores}
              editarProveedor={editarProveedor}
              eliminarProveedor={eliminarProveedor}
            />
          </div>

        </div>

      </main>

      <footer className="text-center text-gray-500 py-6">
        Sistema de Gestión de Proveedores © 2026
      </footer>

    </div>
  );
}

export default App;
