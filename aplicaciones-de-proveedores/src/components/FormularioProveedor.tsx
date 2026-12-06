

import { useState, useEffect } from 'react';
import type { Proveedor } from '../types/Proveedor';
import Swal from 'sweetalert2';

interface Props {
  proveedorEditar: Proveedor | null;
  guardarProveedor: (proveedor: Omit<Proveedor, 'id'>) => void;
  cancelarEdicion: () => void;
}

export default function FormularioProveedor({
  proveedorEditar,
  guardarProveedor,
  cancelarEdicion
}: Props) {

  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');

  useEffect(() => {
    if (proveedorEditar) {
      setNombre(proveedorEditar.nombre);
      setContacto(proveedorEditar.contacto);
      setDireccion(proveedorEditar.direccion);
      setTelefono(proveedorEditar.telefono);
      setCorreo(proveedorEditar.correo);
    } else {
      limpiarFormulario();
    }
  }, [proveedorEditar]);

  function limpiarFormulario() {
    setNombre('');
    setContacto('');
    setDireccion('');
    setTelefono('');
    setCorreo('');
  }

  function manejarEnvio(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Validar campos vacíos
    if (
      !nombre.trim() ||
      !contacto.trim() ||
      !direccion.trim() ||
      !telefono.trim() ||
      !correo.trim()
    ) {
      Swal.fire({
        icon: 'error',
        title: 'Campos obligatorios',
        text: 'Debes completar todos los campos.'
      });
      return;
    }

    // Validar correo electrónico
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      Swal.fire({
        icon: 'error',
        title: 'Correo incorrecto',
        text: 'Ingresa un correo electrónico válido.'
      });
      return;
    }

    // Validar teléfono
    if (!/^[0-9+\s()-]{8,20}$/.test(telefono)) {
      Swal.fire({
        icon: 'error',
        title: 'Teléfono incorrecto',
        text: 'Ingresa un teléfono válido de al menos 8 caracteres.'
      });
      return;
    }

    // Guardar proveedor
    guardarProveedor({
      nombre: nombre.trim(),
      contacto: contacto.trim(),
      direccion: direccion.trim(),
      telefono: telefono.trim(),
      correo: correo.trim()
    });

    limpiarFormulario();
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-xl font-bold text-gray-800 mb-5">
        {proveedorEditar ? 'Editar proveedor' : 'Registrar proveedor'}
      </h2>

      <form onSubmit={manejarEnvio} className="space-y-4">

        <div>
          <label className="block text-sm font-semibold mb-1">
            Nombre del proveedor
          </label>
          <input
            type="text"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Nombre del proveedor"
            maxLength={100}
            required
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Persona de contacto
          </label>
          <input
            type="text"
            value={contacto}
            onChange={e => setContacto(e.target.value)}
            placeholder="Nombre del contacto"
            maxLength={100}
            required
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Dirección
          </label>
          <input
            type="text"
            value={direccion}
            onChange={e => setDireccion(e.target.value)}
            placeholder="Dirección del proveedor"
            maxLength={200}
            required
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Teléfono
          </label>
          <input
            type="tel"
            value={telefono}
            onChange={e => setTelefono(e.target.value)}
            placeholder="Ej. 99999999"
            maxLength={20}
            required
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Correo electrónico
          </label>
          <input
            type="email"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            placeholder="correo@ejemplo.com"
            maxLength={150}
            required
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="flex gap-3">

          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
          >
            {proveedorEditar ? 'Actualizar' : 'Guardar proveedor'}
          </button>

          {proveedorEditar && (
            <button
              type="button"
              onClick={cancelarEdicion}
              className="bg-gray-500 hover:bg-gray-600 text-white px-5 rounded-lg"
            >
              Cancelar
            </button>
          )}

        </div>

      </form>
    </div>
  );
}
