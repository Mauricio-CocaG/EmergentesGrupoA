//initJSpatient_id
import Select from "@/components/Select1";
//endJSpatient_id
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Seguro_del_paciente_form.css';
import client from "@/api";
export default function Seguro_del_paciente_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [seguro_del_paciente, set_seguro_del_paciente] = useState({
        //initJStypeinsured
typeinsured: "",
//endJStypeinsured
//initJSinsuredrecord
insuredrecord: "",
//endJSinsuredrecord
//initJSpatient_id
patient_id: "",
//endJSpatient_id
//initJSinsurance_id
insurance_id: "",
//endJSinsurance_id
//fieldsModel
    });
//extraStates
//initJSpatient_id
const [paciente_list, set_paciente_list] = useState([]);
//endJSpatient_id
//initJSinsurance_id
const [seguro_de_salud_list, set_seguro_de_salud_list] = useState([]);
//endJSinsurance_id
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSpatient_id
client.post('/paciente/list').then(r => set_paciente_list(r?.data?.list || [])),
//endJSpatient_id
//initJSinsurance_id
client.post('/seguro_de_salud/list').then(r => set_seguro_de_salud_list(r?.data?.list || [])),
//endJSinsurance_id
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
//initJSinsuredrecord
if (!seguro_del_paciente?.insuredrecord) errors.push("El campo Registro de asegurado es obligatorio");
//endJSinsuredrecord
//initJSpatient_id
if (!seguro_del_paciente?.patient_id) errors.push("El campo Paciente es obligatorio");
//endJSpatient_id
//initJSinsurance_id
if (!seguro_del_paciente?.insurance_id) errors.push("El campo Seguro es obligatorio");
//endJSinsurance_id
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/seguro_del_paciente/update/${id}`, { seguro_del_paciente }).then(r => {
                    store.showSuccess({ message: "Seguro del paciente Actualizado", redirect: "/dashboard/seguro_del_paciente/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/seguro_del_paciente/create`, { seguro_del_paciente }).then(r => {
                    store.showSuccess({ message: "Seguro del paciente Creado", redirect: "/dashboard/seguro_del_paciente/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Crear Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            }
        } else {
            set_errors([errors[0]]);
            store.showErrors([errors]);
        }
    }
//extraEffect
    useEffect(() => {
        getForeigns();
        if (id) {
            store.setLoading(true);
            client
                .post("/seguro_del_paciente/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(seguro_del_paciente).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : seguro_del_paciente[key];
                        return acc;
                    }, {});
//convertRead
                    set_seguro_del_paciente(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Seguro del paciente" : "REGISTRAR Seguro del paciente"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../seguro_del_paciente/list"
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 shadow-sm bg-transparent 2xl:px-6 px-4 py-2 text-sm font-medium text-black shadow-sm hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
                        >
                            <Icon name="ArrowLeftCircleIcon" className="2xl:h-6 2xl:w-6 sm:mr-4 mr-1 sm:h-5 sm:w-5 h-4 w-4" />
                            Atras
                        </Link>
                    </div>
                </div>
                <div className="sm:mt-3 2xl:mt-4 mt-1 bg-gray-50 rounded-lg border border-gray-200">
                    <Error title="Error en el Formulario" errors={errors} />
                    <form onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200">
                        <div className="px-4 py-4">
                            <div className="grid 2xl:grid-cols-5 lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 2xl:gap-4 sm:gap-2 gap-1">
                                {/* initJSXtypeinsured */}
        <div className="">
            <label htmlFor="typeinsured" className="block font-medium text-black 2xl:text-sm text-xs">
                Tipo de Seguro
            </label>
            <input type="text" name="typeinsured" value={seguro_del_paciente?.typeinsured} onChange={e => set_seguro_del_paciente({ ...seguro_del_paciente, typeinsured: e.target.value })} maxLength="61"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXtypeinsured */}
{/* initJSXinsuredrecord */}
        <div className="">
            <label htmlFor="insuredrecord" className="block font-medium text-black 2xl:text-sm text-xs">
                Registro de asegurado
            </label>
            <input type="text" name="insuredrecord" value={seguro_del_paciente?.insuredrecord} onChange={e => set_seguro_del_paciente({ ...seguro_del_paciente, insuredrecord: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXinsuredrecord */}
{/* initJSXpatient_id */}
                <div className="col-span-1">
                    <Select label="Seleccionar Paciente" options={paciente_list} field="ci" value={seguro_del_paciente?.patient_id} setValue={e => set_seguro_del_paciente({ ...seguro_del_paciente, patient_id: e })} />
                </div>
{/* endJSXpatient_id */}
{/* initJSXinsurance_id */}
                <div className="col-span-1">
                    <Select label="Seleccionar Seguro" options={seguro_de_salud_list} field="name" value={seguro_del_paciente?.insurance_id} setValue={e => set_seguro_del_paciente({ ...seguro_del_paciente, insurance_id: e })} />
                </div>
{/* endJSXinsurance_id */}
{/* inputFields */}
                            </div>
                        </div>
                        <div className="p-2">
                            <div className="flex justify-end">
                                <Link
                                    to="../user/list"
                                    className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                >
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                >
                                    Aceptar
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}