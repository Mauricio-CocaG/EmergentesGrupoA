import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { StoreContext } from "@/context/store";
import './Seguro_del_paciente_detail.css';
import client from "@/api";
export default function Seguro_del_paciente_detail() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const [seguro_del_paciente, set_seguro_del_paciente] = useState({});
    const populate = [
        //initJSpatient_id
"patient_id",
//endJSpatient_id
//initJSinsurance_id
"insurance_id",
//endJSinsurance_id
//foreigns
        "last_user",
    ];
    useEffect(() => {
        if (id) {
            store.setLoading(true);
            client.post('/seguro_del_paciente/read', {
                query: {
                    find: { _id: id },
                    populate,
                }
            }).then(r => {
                set_seguro_del_paciente(r?.data);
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
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">Seguro del paciente Detalle</h1>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
                        <Link
                            to="../seguro_del_paciente/list"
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
                        {/* initJSXtypeinsured */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Tipo de Seguro
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {seguro_del_paciente?.typeinsured}
            </dd>
        </div>
{/* endJSXtypeinsured */}
{/* initJSXinsuredrecord */}
        <div className="">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Registro de asegurado
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {seguro_del_paciente?.insuredrecord}
            </dd>
        </div>
{/* endJSXinsuredrecord */}
{/* initJSXpatient_id */}
        <div className=" ">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Paciente
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {seguro_del_paciente?.patient_id?.ci}
            </dd>
        </div>
{/* endJSXpatient_id */}
{/* initJSXinsurance_id */}
        <div className=" ">
            <dt className="block font-medium text-black 2xl:text-sm text-xs">
                Seguro
            </dt>
            <dd className="block font-medium text-black 2xl:text-sm text-xs">
                {seguro_del_paciente?.insurance_id?.name}
            </dd>
        </div>
{/* endJSXinsurance_id */}
{/* fieldsDetail */}
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Último Editor
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {seguro_del_paciente?.last_user?.name}
                            </dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Creado en
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {new Date(seguro_del_paciente?.createdAt).toLocaleString("es-ES")}
                            </dd>
                        </div>
                        <div className="sm:col-span-1">
                            <dt className="block text-sm font-medium text-gray-700">
                                Actualizado en
                            </dt>
                            <dd className="mt-1 block w-full shadow-sm sm:text-sm border-y-400 text-blue-800 rounded-md">
                                {new Date(seguro_del_paciente?.updatedAt).toLocaleString("es-ES")}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </>
    );
}