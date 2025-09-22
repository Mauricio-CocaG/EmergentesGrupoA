//initJSuser_id
import Autocomplete from "@/components/Autocomplete";
//endJSuser_id
//initJSepidemiologica_week
import Select from "@/components/Select1";
//endJSepidemiologica_week
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Archivo_form.css';
import client from "@/api";

export default function Archivo_form() {
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);

    const [archivo, set_archivo] = useState({
        code: "",
        symptoms_date: "",
        discovery_method: "",
        epidemiologica_week: "SEMANA 1",
        user_id: "",
        patient_id: ""
    });

    const [user_list, set_user_list] = useState([]);
    const [paciente_list, set_paciente_list] = useState([]);

    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
            client.post('/user/list').then(r => set_user_list(r?.data?.list || [])),
            client.post('/paciente/list').then(r => set_paciente_list(r?.data?.list || [])),
        ]).finally(() => store.setLoading(false));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        if (!archivo?.code) errors.push("El campo Codigo es obligatorio");
        if (!archivo?.symptoms_date) errors.push("El campo Fecha de Sintomas es obligatorio");
        if (!archivo?.discovery_method) errors.push("El campo Metodo de Descubrimiento es obligatorio");
        if (!archivo?.epidemiologica_week) errors.push("El campo Semana Epidemiologica es obligatorio");
        if (!archivo?.user_id) errors.push("El campo Usuario es obligatorio");
        if (!archivo?.patient_id) errors.push("El campo Paciente es obligatorio");

        if (errors.length === 0) {
            store.setLoading(true);
            if (id) {
                client.put(`/archivo/update/${id}`, { archivo }).then(r => {
                    store.showSuccess({ message: "Archivo Actualizado", redirect: "/dashboard/archivo/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/archivo/create`, { archivo }).then(r => {
                    const archivoId = r?.data?._id;
                    store.showSuccess({ message: "Archivo Creado. Ahora registre el Caso relacionado" });
                    navigate(`/dashboard/caso/create?file_id=${archivoId}`);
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

    useEffect(() => {
        getForeigns();
        if (id) {
            store.setLoading(true);
            client
                .post("/archivo/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(archivo).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : archivo[key];
                        return acc;
                    }, {});
                    if (update?.symptoms_date) update.symptoms_date = new Date(update.symptoms_date).toISOString().slice(0, 10);
                    set_archivo(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);

    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1 py-0.5 sm:py-0.5 2xl:py-1 sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Archivo" : "REGISTRAR Archivo"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../archivo/list"
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 shadow-sm bg-transparent 2xl:px-6 px-4 py-2 text-sm font-medium text-black hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                                <div>
                                    <label htmlFor="code" className="block font-medium text-black 2xl:text-sm text-xs">Codigo</label>
                                    <input type="text" name="code" value={archivo.code} onChange={e => set_archivo({ ...archivo, code: e.target.value })} required className="block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md" />
                                </div>
                                <div>
                                    <label htmlFor="symptoms_date" className="block font-medium text-black 2xl:text-sm text-xs">Fecha de Sintomas</label>
                                    <input type="date" name="symptoms_date" value={archivo.symptoms_date} onChange={e => set_archivo({ ...archivo, symptoms_date: e.target.value })} required className="block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md" />
                                </div>
                                <div>
                                    <label htmlFor="discovery_method" className="block text-sm font-medium text-gray-800">Metodo de Descubrimiento</label>
                                    <textarea name="discovery_method" value={archivo.discovery_method} onChange={e => set_archivo({ ...archivo, discovery_method: e.target.value })} required rows="3" className="block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md" />
                                </div>
                                <div className="col-span-1">
                                    <Select label="Seleccionar Semana Epidemiologica" options={["SEMANA 1", "SEMANA 2", "SEMANA 3"]} value={archivo.epidemiologica_week} setValue={e => set_archivo({ ...archivo, epidemiologica_week: e })} />
                                </div>
                                <div className="col-span-1">
                                    <Autocomplete label="Seleccionar Usuario" options={user_list} fields={["name"]} value={archivo.user_id} setValue={e => set_archivo({ ...archivo, user_id: e })} />
                                </div>
                                <div className="col-span-1">
                                    <Autocomplete label="Seleccionar Paciente" options={paciente_list} fields={["ci"]} value={archivo.patient_id} setValue={e => set_archivo({ ...archivo, patient_id: e })} />
                                </div>
                            </div>
                        </div>
                        <div className="p-2">
                            <div className="flex justify-end">
                                <Link
                                    to="../user/list"
                                    className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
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
