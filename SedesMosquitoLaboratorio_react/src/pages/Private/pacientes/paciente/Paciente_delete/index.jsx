import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { StoreContext } from "@/context/store";
import './Paciente_delete.css';
import client from "@/api";
export default function Paciente_delete() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [paciente, set_paciente] = useState({});
    const populate = [
        //initJSuser_id
"user_id",
//endJSuser_id
//foreigns
        "last_user",
    ];
    function deletePaciente() {
        store.setLoading(true);
        client.delete(`/paciente/delete/${id}`).then(r => {
            store.showSuccess({ message: "Registro Eliminado", redirect: "/dashboard/paciente/list", navigate });
        }).catch(e => {
            store.showErrors(["Error al Eliminar el Registro"]);
        }).finally(() => store.setLoading(false));
    }
    useEffect(() => {
        store.setLoading(true);
        if (id) {
            store.setLoading(true);
            client.post('/paciente/read', {
                query: {
                    find: { _id: id },
                    populate,
                }
            }).then(r => {
                set_paciente(r?.data);
            }).finally(() => store.setLoading(false));
        }
    }, [])
    return (
        <>
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="bg-gray-50 px-4 py-3 rounded-lg border-gray-200 border sm:flex sm:items-center">
                    <div className="sm:flex-auto">
                        <h1 className="text-xl font-semibold text-gray-900 uppercase">ELIMINAR Paciente</h1>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
                        <Link
                            to="../paciente/list"
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-transparent bg-transparent px-4 py-2 text-sm font-medium text-black shadow-sm hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 sm:w-auto"
                        >
                            <Icon name="ArrowLeftCircleIcon" className="h-6 w-6" />
                            Atras
                        </Link>
                    </div>
                </div>
                <div className="sm:mt-3 2xl:mt-4 mt-1  px-4 py-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-lg mt-2 max-w-xl text-2xl text-gray-500">
                        <p>
                            ¿Está seguro de eliminar el registro?
                        </p>
                    </div>
                    <div className="mt-5">
                        <button type="button" onClick={deletePaciente} className="text-lg inline-flex items-center justify-center px-4 py-2 border border-transparent font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm">
                            Eliminar Paciente
                        </button>
                    </div>
                    <dl className=" grid 2xl:grid-cols-5 sm:grid-cols-4 grid-cols-1 2xl:gap-4 sm:gap-2 gap-1">
                        {/* initJSXname */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Nombre
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.name}
            </dd>
        </div>
{/* endJSXname */}
{/* initJSXlast_name */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Apellido Paterno
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.last_name}
            </dd>
        </div>
{/* endJSXlast_name */}
{/* initJSXsecond_last_name */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Apellido Materno
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.second_last_name}
            </dd>
        </div>
{/* endJSXsecond_last_name */}
{/* initJSXgender */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Genero
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.gender}
            </dd>
        </div>
{/* endJSXgender */}
{/* initJSXci */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Carnet de Indentidad
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.ci}
            </dd>
        </div>
{/* endJSXci */}
{/* initJSXphone */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Telefono
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.phone}
            </dd>
        </div>
{/* endJSXphone */}
{/* initJSXcode */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Codigo Paciente
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.code}
            </dd>
        </div>
{/* endJSXcode */}
{/* initJSXuser_id */}
        <div className=" ">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Usuario
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {paciente?.user_id?.name}
            </dd>
        </div>
{/* endJSXuser_id */}
{/* initJSXbirth_date */}
        <div className=" ">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Fecha de Nacimiento
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {new Date(paciente?.birth_date).toLocaleDateString("es-ES")}
            </dd>
        </div>
{/* endJSXbirth_date */}
{/* fieldsDetail */}
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Último Editor
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {paciente?.last_user?.name}
                            </dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Creado en
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {new Date(paciente?.createdAt).toLocaleString("es-ES")}
                            </dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Actualizado en
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {new Date(paciente?.updatedAt).toLocaleString("es-ES")}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </>
    );
}