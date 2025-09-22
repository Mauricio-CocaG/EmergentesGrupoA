//initJSpatient_id
import Select from "@/components/Select1";
//endJSpatient_id
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Datos_de_embarazo_form.css';
import client from "@/api";
export default function Datos_de_embarazo_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [datos_de_embarazo, set_datos_de_embarazo] = useState({
        //initJSlastmenstruationdate
lastmenstruationdate: "",
//endJSlastmenstruationdate
//initJSchildbirthdate
childbirthdate: "",
//endJSchildbirthdate
//initJSdisease
disease: "Sin enfermedades",
//endJSdisease
//initJSpatient_id
patient_id: "",
//endJSpatient_id
//fieldsModel
    });
//extraStates
//initJSpatient_id
const [paciente_list, set_paciente_list] = useState([]);
//endJSpatient_id
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSpatient_id
client.post('/paciente/list').then(r => set_paciente_list(r?.data?.list || [])),
//endJSpatient_id
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        //initJSlastmenstruationdate
if (!datos_de_embarazo?.lastmenstruationdate) errors.push("El campo fecha de la ultima menstruacion es obligatorio");
//endJSlastmenstruationdate
//initJSdisease
if (!datos_de_embarazo?.disease) errors.push("El campo Enfermedad es obligatorio");
//endJSdisease
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/datos_de_embarazo/update/${id}`, { datos_de_embarazo }).then(r => {
                    store.showSuccess({ message: "Datos de embarazo Actualizado", redirect: "/dashboard/datos_de_embarazo/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/datos_de_embarazo/create`, { datos_de_embarazo }).then(r => {
                    store.showSuccess({ message: "Datos de embarazo Creado", redirect: "/dashboard/datos_de_embarazo/list", navigate });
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
                .post("/datos_de_embarazo/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(datos_de_embarazo).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : datos_de_embarazo[key];
                        return acc;
                    }, {});
                    //initJSlastmenstruationdate
if (update?.lastmenstruationdate) update.lastmenstruationdate = new Date(update.lastmenstruationdate).toISOString().slice(0, 10);
//endJSlastmenstruationdate
//initJSchildbirthdate
if (update?.childbirthdate) update.childbirthdate = new Date(update.childbirthdate).toISOString().slice(0, 10);
//endJSchildbirthdate
//convertRead
                    set_datos_de_embarazo(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Datos de embarazo" : "REGISTRAR Datos de embarazo"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../datos_de_embarazo/list"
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
                                {/* initJSXlastmenstruationdate */}
            <div className="">
                <label htmlFor="lastmenstruationdate" className="block font-medium text-black 2xl:text-sm text-xs">
                    fecha de la ultima menstruacion
                </label>
                <input type="date" name="lastmenstruationdate" value={datos_de_embarazo?.lastmenstruationdate} onChange={e => set_datos_de_embarazo({ ...datos_de_embarazo, lastmenstruationdate: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md extraclass" />
            </div>
{/* endJSXlastmenstruationdate */}
{/* initJSXchildbirthdate */}
            <div className="">
                <label htmlFor="childbirthdate" className="block font-medium text-black 2xl:text-sm text-xs">
                    Fecha de nacimiento del nino
                </label>
                <input type="date" name="childbirthdate" value={datos_de_embarazo?.childbirthdate} onChange={e => set_datos_de_embarazo({ ...datos_de_embarazo, childbirthdate: e.target.value })}  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md extraclass" />
            </div>
{/* endJSXchildbirthdate */}
{/* initJSXdisease */}
        <div className="">
            <label htmlFor="disease" className="block font-medium text-black 2xl:text-sm text-xs">
                Enfermedad
            </label>
            <input type="text" name="disease" value={datos_de_embarazo?.disease} onChange={e => set_datos_de_embarazo({ ...datos_de_embarazo, disease: e.target.value })} required maxLength="200"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXdisease */}
{/* initJSXpatient_id */}
                <div className="col-span-1">
                    <Select label="Seleccionar Paciente" options={paciente_list} field="ci" value={datos_de_embarazo?.patient_id} setValue={e => set_datos_de_embarazo({ ...datos_de_embarazo, patient_id: e })} />
                </div>
{/* endJSXpatient_id */}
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