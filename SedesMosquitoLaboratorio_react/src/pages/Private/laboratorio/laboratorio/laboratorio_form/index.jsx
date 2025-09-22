//initJSmunicipalityid
import Select from "@/components/Select1";
//endJSmunicipalityid
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './laboratorio_form.css';
import client from "@/api";
export default function laboratorio_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [laboratorio, set_laboratorio] = useState({
        //initJSname
name: "",
//endJSname
//initJScode_conalab
code_conalab: "",
//endJScode_conalab
//initJStype
type: "",
//endJStype
//initJSlevel
level: "",
//endJSlevel
//initJSmunicipalityid
municipalityid: "",
//endJSmunicipalityid
//fieldsModel
    });
//extraStates
//initJSmunicipalityid
const [municipio_list, set_municipio_list] = useState([]);
//endJSmunicipalityid
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSmunicipalityid
client.post('/municipio/list').then(r => set_municipio_list(r?.data?.list || [])),
//endJSmunicipalityid
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        //initJSname
if (!laboratorio?.name) errors.push("El campo Nombre es obligatorio");
//endJSname
//initJScode_conalab
if (!laboratorio?.code_conalab) errors.push("El campo Codigo Conalab es obligatorio");
//endJScode_conalab
//initJStype
if (!laboratorio?.type) errors.push("El campo Tipo es obligatorio");
//endJStype
//initJSlevel
if (!laboratorio?.level) errors.push("El campo Nivel es obligatorio");
//endJSlevel
//initJSmunicipalityid
if (!laboratorio?.municipalityid) errors.push("El campo Municipio es obligatorio");
//endJSmunicipalityid
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/laboratorio/update/${id}`, { laboratorio }).then(r => {
                    store.showSuccess({ message: "laboratorio Actualizado", redirect: "/dashboard/laboratorio/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/laboratorio/create`, { laboratorio }).then(r => {
                    store.showSuccess({ message: "laboratorio Creado", redirect: "/dashboard/laboratorio/list", navigate });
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
                .post("/laboratorio/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(laboratorio).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : laboratorio[key];
                        return acc;
                    }, {});
//convertRead
                    set_laboratorio(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR laboratorio" : "REGISTRAR laboratorio"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../laboratorio/list"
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
                                {/* initJSXname */}
        <div className="">
            <label htmlFor="name" className="block font-medium text-black 2xl:text-sm text-xs">
                Nombre
            </label>
            <input type="text" name="name" value={laboratorio?.name} onChange={e => set_laboratorio({ ...laboratorio, name: e.target.value })} required maxLength="100"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXname */}
{/* initJSXcode_conalab */}
        <div className="">
            <label htmlFor="code_conalab" className="block font-medium text-black 2xl:text-sm text-xs">
                Codigo Conalab
            </label>
            <input type="text" name="code_conalab" value={laboratorio?.code_conalab} onChange={e => set_laboratorio({ ...laboratorio, code_conalab: e.target.value })} required maxLength="7"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXcode_conalab */}
{/* initJSXtype */}
        <div className="">
            <label htmlFor="type" className="block font-medium text-black 2xl:text-sm text-xs">
                Tipo
            </label>
            <input type="text" name="type" value={laboratorio?.type} onChange={e => set_laboratorio({ ...laboratorio, type: e.target.value })} required maxLength="20"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md lowercase" />
        </div>
{/* endJSXtype */}
{/* initJSXlevel */}
        <div className="">
            <label htmlFor="level" className="block font-medium text-black 2xl:text-sm text-xs">
                Nivel
            </label>
            <input type="text" name="level" value={laboratorio?.level} onChange={e => set_laboratorio({ ...laboratorio, level: e.target.value })} required maxLength="1"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md uppercase" />
        </div>
{/* endJSXlevel */}
{/* initJSXmunicipalityid */}
                <div className="col-span-1">
                    <Select label="Seleccionar Municipio" options={municipio_list} field="name" value={laboratorio?.municipalityid} setValue={e => set_laboratorio({ ...laboratorio, municipalityid: e })} />
                </div>
{/* endJSXmunicipalityid */}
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