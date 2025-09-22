import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { StoreContext } from "@/context/store";
import './Paciente_detail.css';
import client from "@/api";
export default function Paciente_detail() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const [paciente, set_paciente] = useState({});
    const populate = [
        //initJSuser_id
"user_id",
//endJSuser_id
//foreigns
        "last_user",
    ];
    useEffect(() => {
        if (id) {
            store.setLoading(true);
            client.post('/paciente/read', {
                query: {
                    find: { _id: id },
                    populate,
                }
            }).then(r => {
                set_paciente(r?.data);
            }).catch(e => {
                store.showErrors(["Error en la lectura"]);
            }).finally(() => store.setLoading(false));
        }
    }, [])
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">Paciente Detalle</h1>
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