import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { StoreContext } from "@/context/store";
import './laboratorio_delete.css';
import client from "@/api";
export default function laboratorio_delete() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [laboratorio, set_laboratorio] = useState({});
    const populate = [
//initJSmunicipalityid
"municipalityid",
//endJSmunicipalityid
//foreigns
        "last_user",
    ];
    function deletelaboratorio() {
        store.setLoading(true);
        client.delete(`/laboratorio/delete/${id}`).then(r => {
            store.showSuccess({ message: "Registro Eliminado", redirect: "/dashboard/laboratorio/list", navigate });
        }).catch(e => {
            store.showErrors(["Error al Eliminar el Registro"]);
        }).finally(() => store.setLoading(false));
    }
    useEffect(() => {
        store.setLoading(true);
        if (id) {
            store.setLoading(true);
            client.post('/laboratorio/read', {
                query: {
                    find: { _id: id },
                    populate,
                }
            }).then(r => {
                set_laboratorio(r?.data);
            }).finally(() => store.setLoading(false));
        }
    }, [])
    return (
        <>
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="bg-gray-50 px-4 py-3 rounded-lg border-gray-200 border sm:flex sm:items-center">
                    <div className="sm:flex-auto">
                        <h1 className="text-xl font-semibold text-gray-900 uppercase">ELIMINAR laboratorio</h1>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
                        <Link
                            to="../laboratorio/list"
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
                        <button type="button" onClick={deletelaboratorio} className="text-lg inline-flex items-center justify-center px-4 py-2 border border-transparent font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm">
                            Eliminar laboratorio
                        </button>
                    </div>
                    <dl className=" grid 2xl:grid-cols-5 sm:grid-cols-4 grid-cols-1 2xl:gap-4 sm:gap-2 gap-1">
                        {/* initJSXname */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Nombre
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {laboratorio?.name}
            </dd>
        </div>
{/* endJSXname */}
{/* initJSXcode_conalab */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Codigo_conalab
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {laboratorio?.code_conalab}
            </dd>
        </div>
{/* endJSXcode_conalab */}
{/* initJSXtype */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Tipo
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {laboratorio?.type}
            </dd>
        </div>
{/* endJSXtype */}
{/* initJSXlevel */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Nivel
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {laboratorio?.level}
            </dd>
        </div>
{/* endJSXlevel */}
{/* initJSXmunicipalityid */}
        <div className=" ">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Municipio
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {laboratorio?.municipalityid?.name}
            </dd>
        </div>
{/* endJSXmunicipalityid */}
{/* fieldsDetail */}
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Último Editor
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {laboratorio?.last_user?.name}
                            </dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Creado en
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {new Date(laboratorio?.createdAt).toLocaleString("es-ES")}
                            </dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Actualizado en
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {new Date(laboratorio?.updatedAt).toLocaleString("es-ES")}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </>
    );
}