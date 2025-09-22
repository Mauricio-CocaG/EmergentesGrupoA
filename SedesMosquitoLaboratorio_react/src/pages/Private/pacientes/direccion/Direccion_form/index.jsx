//initJSmunicipalityid
import Select from "@/components/Select1";
//endJSmunicipalityid
//initJSubicacion
import MapInput from "@/components/MapInput";
//endJSubicacion
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Direccion_form.css';
import client from "@/api";
export default function Direccion_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [direccion, set_direccion] = useState({
        //initJScity
city: "",
//endJScity
//initJSneighborhood
neighborhood: "",
//endJSneighborhood
//initJSubicacion
ubicacion: {
            latitude: '',
            longitude: ''
        },
//endJSubicacion
//initJSmunicipalityid
municipalityid: "",
//endJSmunicipalityid
//initJSpatientid
patientid: "",
//endJSpatientid
//fieldsModel
    });
//extraStates
//initJSmunicipalityid
const [municipio_list, set_municipio_list] = useState([]);
//endJSmunicipalityid
//initJSpatientid
const [paciente_list, set_paciente_list] = useState([]);
//endJSpatientid
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSmunicipalityid
client.post('/municipio/list').then(r => set_municipio_list(r?.data?.list || [])),
//endJSmunicipalityid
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
        //initJScity
if (!direccion?.city) errors.push("El campo Ciudad es obligatorio");
//endJScity
//initJSneighborhood
if (!direccion?.neighborhood) errors.push("El campo Vecindario es obligatorio");
//endJSneighborhood
//initJSubicacion
if (!direccion?.ubicacion?.latitude || !direccion?.ubicacion?.longitude) errors.push("El campo Ubicacion es obligatorio");
//endJSubicacion
//initJSmunicipalityid
if (!direccion?.municipalityid) errors.push("El campo Municipio es obligatorio");
//endJSmunicipalityid
//initJSpatientid
if (!direccion?.patientid) errors.push("El campo Paciente es obligatorio");
//endJSpatientid
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/direccion/update/${id}`, { direccion }).then(r => {
                    store.showSuccess({ message: "Direccion Actualizado", redirect: "/dashboard/direccion/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/direccion/create`, { direccion }).then(r => {
                    store.showSuccess({ message: "Direccion Creado", redirect: "/dashboard/direccion/list", navigate });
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
                .post("/direccion/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(direccion).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : direccion[key];
                        return acc;
                    }, {});
//convertRead
                    set_direccion(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Direccion" : "REGISTRAR Direccion"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../direccion/list"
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
                                {/* initJSXcity */}
        <div className="">
            <label htmlFor="city" className="block font-medium text-black 2xl:text-sm text-xs">
                Ciudad
            </label>
            <input type="text" name="city" value={direccion?.city} onChange={e => set_direccion({ ...direccion, city: e.target.value })} required maxLength="99"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXcity */}
{/* initJSXneighborhood */}
        <div className="">
            <label htmlFor="neighborhood" className="block font-medium text-black 2xl:text-sm text-xs">
                Vecindario
            </label>
            <input type="text" name="neighborhood" value={direccion?.neighborhood} onChange={e => set_direccion({ ...direccion, neighborhood: e.target.value })} required maxLength="200"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXneighborhood */}
{/* initJSXubicacion */}
        <div className="col-span-3">
            <MapInput label="Ubicacion" coordinates={direccion?.ubicacion} setCoordinates={e => set_direccion(prev => ({ ...prev, ubicacion: e }))} latDefault="-17.3938" lonDefault="-66.1568" />
        </div>
{/* endJSXubicacion */}
{/* initJSXmunicipalityid */}
                <div className="col-span-1">
                    <Select label="Seleccionar Municipio" options={municipio_list} field="name" value={direccion?.municipalityid} setValue={e => set_direccion({ ...direccion, municipalityid: e })} />
                </div>
{/* endJSXmunicipalityid */}
{/* initJSXpatientid */}
                <div className="col-span-1">
                    <Select label="Seleccionar Paciente" options={paciente_list} field="ci" value={direccion?.patientid} setValue={e => set_direccion({ ...direccion, patientid: e })} />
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