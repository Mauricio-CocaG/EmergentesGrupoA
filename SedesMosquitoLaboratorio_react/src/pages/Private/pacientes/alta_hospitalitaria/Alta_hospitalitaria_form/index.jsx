//initJSdischargetype
import Select from "@/components/Select1";
//endJSdischargetype
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Alta_hospitalitaria_form.css';
import client from "@/api";
export default function Alta_hospitalitaria_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [alta_hospitalitaria, set_alta_hospitalitaria] = useState({
        //initJSdischargetype
dischargetype: "",
//endJSdischargetype
//initJSdischargedate
dischargedate: new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16),
//endJSdischargedate
//initJShospitalized_id
hospitalized_id: "",
//endJShospitalized_id
//fieldsModel
    });
//extraStates
//initJShospitalized_id
const [hospitalizacion_list, set_hospitalizacion_list] = useState([]);
//endJShospitalized_id
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJShospitalized_id
client.post('/hospitalizacion/list').then(r => set_hospitalizacion_list(r?.data?.list || [])),
//endJShospitalized_id
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        //initJSdischargetype
if (!alta_hospitalitaria?.dischargetype) errors.push("El campo Tipo de Alta es obligatorio");
//endJSdischargetype
//initJSdischargedate
if (!alta_hospitalitaria?.dischargedate) errors.push("El campo Fecha de Alta es obligatorio");
//endJSdischargedate
//initJShospitalized_id
if (!alta_hospitalitaria?.hospitalized_id) errors.push("El campo Hospitalizacion es obligatorio");
//endJShospitalized_id
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/alta_hospitalitaria/update/${id}`, { alta_hospitalitaria }).then(r => {
                    store.showSuccess({ message: "Alta hospitalitaria Actualizado", redirect: "/dashboard/alta_hospitalitaria/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/alta_hospitalitaria/create`, { alta_hospitalitaria }).then(r => {
                    store.showSuccess({ message: "Alta hospitalitaria Creado", redirect: "/dashboard/alta_hospitalitaria/list", navigate });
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
                .post("/alta_hospitalitaria/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(alta_hospitalitaria).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : alta_hospitalitaria[key];
                        return acc;
                    }, {});
//initJSdischargedate
if (update?.dischargedate) update.dischargedate = new Date(update.dischargedate).toISOString().slice(0, 16);
//endJSdischargedate
//convertRead
                    set_alta_hospitalitaria(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Alta hospitalitaria" : "REGISTRAR Alta hospitalitaria"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../alta_hospitalitaria/list"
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
                                {/* initJSXdischargetype */}
                <div className="col-span-1">
                    <Select label="Seleccionar Tipo de Alta" options={["Fuga", "Fallecimiento", "Medica"]} value={alta_hospitalitaria?.dischargetype} setValue={e => set_alta_hospitalitaria({ ...alta_hospitalitaria, dischargetype: e })} />
                </div>
{/* endJSXdischargetype */}
{/* initJSXdischargedate */}
            <div className="">
                <label htmlFor="dischargedate" className="block font-medium text-black 2xl:text-sm text-xs">
                    Fecha de Alta
                </label>
                <input type="datetime-local" name="dischargedate" value={alta_hospitalitaria?.dischargedate} onChange={e => set_alta_hospitalitaria({ ...alta_hospitalitaria, dischargedate: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md extraclass" />
            </div>
{/* endJSXdischargedate */}
{/* initJSXhospitalized_id */}
                <div className="col-span-1">
                    <Select label="Seleccionar Hospitalizacion" options={hospitalizacion_list} field="hospitalname" value={alta_hospitalitaria?.hospitalized_id} setValue={e => set_alta_hospitalitaria({ ...alta_hospitalitaria, hospitalized_id: e })} />
                </div>
{/* endJSXhospitalized_id */}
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