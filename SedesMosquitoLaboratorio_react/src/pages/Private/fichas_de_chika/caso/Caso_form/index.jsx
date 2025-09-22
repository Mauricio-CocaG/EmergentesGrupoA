//initJSdisease_id
import Select from "@/components/Select1";
//endJSdisease_id
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Caso_form.css';
import client from "@/api";
export default function Caso_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [caso, set_caso] = useState({
        //initJScasetype
casetype: "",
//endJScasetype
//initJSmethod
method: "",
//endJSmethod
//initJSdisease_id
disease_id: "",
//endJSdisease_id
//initJSfile_id
file_id: "",
//endJSfile_id
//fieldsModel
    });
//extraStates
//initJSdisease_id
const [enfermedad_list, set_enfermedad_list] = useState([]);
//endJSdisease_id
//initJSfile_id
const [archivo_list, set_archivo_list] = useState([]);
//endJSfile_id
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSdisease_id
client.post('/enfermedad/list').then(r => set_enfermedad_list(r?.data?.list || [])),
//endJSdisease_id
//initJSfile_id
client.post('/archivo/list').then(r => set_archivo_list(r?.data?.list || [])),
//endJSfile_id
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        //initJScasetype
if (!caso?.casetype) errors.push("El campo Caso Tipo es obligatorio");
//endJScasetype
//initJSmethod
if (!caso?.method) errors.push("El campo Metodo es obligatorio");
//endJSmethod
//initJSdisease_id
if (!caso?.disease_id) errors.push("El campo Enfermedad es obligatorio");
//endJSdisease_id
//initJSfile_id
if (!caso?.file_id) errors.push("El campo Archivo es obligatorio");
//endJSfile_id
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/caso/update/${id}`, { caso }).then(r => {
                    store.showSuccess({ message: "Caso Actualizado", redirect: "/dashboard/caso/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/caso/create`, { caso }).then(r => {
                    store.showSuccess({ message: "Caso Creado", redirect: "/dashboard/caso/list", navigate });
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
                .post("/caso/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(caso).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : caso[key];
                        return acc;
                    }, {});
//convertRead
                    set_caso(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Caso" : "REGISTRAR Caso"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../caso/list"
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
                                {/* initJSXcasetype */}
        <div className="">
            <label htmlFor="casetype" className="block font-medium text-black 2xl:text-sm text-xs">
                Caso Tipo
            </label>
            <input type="text" name="casetype" value={caso?.casetype} onChange={e => set_caso({ ...caso, casetype: e.target.value })} required maxLength="14"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXcasetype */}
{/* initJSXmethod */}
        <div className="">
            <label htmlFor="method" className="block font-medium text-black 2xl:text-sm text-xs">
                Metodo
            </label>
            <input type="text" name="method" value={caso?.method} onChange={e => set_caso({ ...caso, method: e.target.value })} required maxLength="30"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXmethod */}
{/* initJSXdisease_id */}
                <div className="col-span-1">
                    <Select label="Seleccionar Enfermedad" options={enfermedad_list} field="name" value={caso?.disease_id} setValue={e => set_caso({ ...caso, disease_id: e })} />
                </div>
{/* endJSXdisease_id */}
{/* initJSXfile_id */}
                <div className="col-span-1">
                    <Select label="Seleccionar Archivo" options={archivo_list} field="code" value={caso?.file_id} setValue={e => set_caso({ ...caso, file_id: e })} />
                </div>
{/* endJSXfile_id */}
{/* inputFields */}
                            </div>
                        </div>
                        <div className="p-2">
                            <div className="flex justify-end">
                                <Link
                                    to="../user/list"
                                    className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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