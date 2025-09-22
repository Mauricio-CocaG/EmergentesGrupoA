//initJSpatientid
import Autocomplete from "@/components/Autocomplete";
//endJSpatientid
//initJStype
import Select from "@/components/Select1";
//endJStype
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Hospitalizacion_form.css';
import client from "@/api";
export default function Hospitalizacion_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [hospitalizacion, set_hospitalizacion] = useState({
//initJSentrydate
entrydate: new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16),
//endJSentrydate
//initJStype
type: "Hospitalizacion general",
//endJStype
//initJShospitalname
hospitalname: "",
//endJShospitalname
//initJSpatientid
patientid: "",
//endJSpatientid
//fieldsModel
    });
//extraStates
//initJSpatientid
const [paciente_list, set_paciente_list] = useState([]);
//endJSpatientid
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSpatientid
client.post('/paciente/list').then(r => set_paciente_list(r?.data?.list || [])),
//endJSpatientid
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
//initJSentrydate
if (!hospitalizacion?.entrydate) errors.push("El campo Fecha de Entrada es obligatorio");
//endJSentrydate
//initJStype
if (!hospitalizacion?.type) errors.push("El campo Tipo de Hospitalizacion es obligatorio");
//endJStype
//initJShospitalname
if (!hospitalizacion?.hospitalname) errors.push("El campo Nombre del Hospital es obligatorio");
//endJShospitalname
//initJSpatientid
if (!hospitalizacion?.patientid) errors.push("El campo Paciente es obligatorio");
//endJSpatientid
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/hospitalizacion/update/${id}`, { hospitalizacion }).then(r => {
                    store.showSuccess({ message: "Hospitalizacion Actualizado", redirect: "/dashboard/hospitalizacion/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/hospitalizacion/create`, { hospitalizacion }).then(r => {
                    store.showSuccess({ message: "Hospitalizacion Creado", redirect: "/dashboard/hospitalizacion/list", navigate });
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
                .post("/hospitalizacion/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(hospitalizacion).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : hospitalizacion[key];
                        return acc;
                    }, {});
//initJSentrydate
if (update?.entrydate) update.entrydate = new Date(update.entrydate).toISOString().slice(0, 16);
//endJSentrydate
//convertRead
                    set_hospitalizacion(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Hospitalizacion" : "REGISTRAR Hospitalizacion"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../hospitalizacion/list"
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
{/* initJSXentrydate */}
            <div className="">
                <label htmlFor="entrydate" className="block font-medium text-black 2xl:text-sm text-xs">
                    Fecha de Entrada
                </label>
                <input type="datetime-local" name="entrydate" value={hospitalizacion?.entrydate} onChange={e => set_hospitalizacion({ ...hospitalizacion, entrydate: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md extraclass" />
            </div>
{/* endJSXentrydate */}
{/* initJSXtype */}
                <div className="col-span-1">
                    <Select label="Seleccionar Tipo de Hospitalizacion" options={["Hospitalizacion general", "Hospitalizacion en UTI", "Hospitalizacion domiciliaria", "Hospitalizacion intermedia"]} value={hospitalizacion?.type} setValue={e => set_hospitalizacion({ ...hospitalizacion, type: e })} />
                </div>
{/* endJSXtype */}
{/* initJSXhospitalname */}
        <div className="">
            <label htmlFor="hospitalname" className="block font-medium text-black 2xl:text-sm text-xs">
                Nombre del Hospital
            </label>
            <input type="text" name="hospitalname" value={hospitalizacion?.hospitalname} onChange={e => set_hospitalizacion({ ...hospitalizacion, hospitalname: e.target.value })} required maxLength="100"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXhospitalname */}
{/* initJSXpatientid */}
                <div className="col-span-1">
                    <Autocomplete label="Seleccionar Paciente" options={paciente_list} fields={["ci"]} value={hospitalizacion?.patientid} setValue={e => set_hospitalizacion({ ...hospitalizacion, patientid: e })} />
                </div>
{/* endJSXpatientid */}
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