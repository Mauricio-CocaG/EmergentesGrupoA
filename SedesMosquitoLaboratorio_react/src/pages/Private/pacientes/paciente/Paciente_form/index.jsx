//initJSuser_id
import Autocomplete from "@/components/Autocomplete";
//endJSuser_id
//initJSgender
import Select from "@/components/Select1";
//endJSgender
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Paciente_form.css';
import client from "@/api";
export default function Paciente_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [paciente, set_paciente] = useState({
        //initJSname
name: "",
//endJSname
//initJSlast_name
last_name: "",
//endJSlast_name
//initJSsecond_last_name
second_last_name: "",
//endJSsecond_last_name
//initJSgender
gender: "M",
//endJSgender
//initJSci
ci: "",
//endJSci
//initJSphone
phone: "",
//endJSphone
//initJScode
code: "",
//endJScode
//initJSuser_id
user_id: "",
//endJSuser_id
//initJSbirth_date
birth_date: "",
//endJSbirth_date
//fieldsModel
    });
//extraStates
//initJSuser_id
const [user_list, set_user_list] = useState([]);
//endJSuser_id
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSuser_id
client.post('/user/list').then(r => set_user_list(r?.data?.list || [])),
//endJSuser_id
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        //initJSname
if (!paciente?.name) errors.push("El campo Nombre es obligatorio");
//endJSname
//initJSgender
if (!paciente?.gender) errors.push("El campo Genero es obligatorio");
//endJSgender
//initJSci
if (!paciente?.ci) errors.push("El campo Carnet de Indentidad es obligatorio");
//endJSci
//initJSphone
if (!paciente?.phone) errors.push("El campo Telefono es obligatorio");
//endJSphone
//initJScode
if (!paciente?.code) errors.push("El campo Codigo Paciente es obligatorio");
//endJScode
//initJSuser_id
if (!paciente?.user_id) errors.push("El campo Usuario es obligatorio");
//endJSuser_id
//initJSbirth_date
if (!paciente?.birth_date) errors.push("El campo Fecha de Nacimiento es obligatorio");
//endJSbirth_date
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/paciente/update/${id}`, { paciente }).then(r => {
                    store.showSuccess({ message: "Paciente Actualizado", redirect: "/dashboard/paciente/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/paciente/create`, { paciente }).then(r => {
                    store.showSuccess({ message: "Paciente Creado", redirect: "/dashboard/paciente/list", navigate });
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
                .post("/paciente/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(paciente).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : paciente[key];
                        return acc;
                    }, {});
//initJSbirth_date
if (update?.birth_date) update.birth_date = new Date(update.birth_date).toISOString().slice(0, 10);
//endJSbirth_date
//convertRead
                    set_paciente(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Paciente" : "REGISTRAR Paciente"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../paciente/list"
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
            <input type="text" name="name" value={paciente?.name} onChange={e => set_paciente({ ...paciente, name: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md uppercase" />
        </div>
{/* endJSXname */}
{/* initJSXlast_name */}
        <div className="">
            <label htmlFor="last_name" className="block font-medium text-black 2xl:text-sm text-xs">
                Apellido Paterno
            </label>
            <input type="text" name="last_name" value={paciente?.last_name} onChange={e => set_paciente({ ...paciente, last_name: e.target.value })}  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXlast_name */}
{/* initJSXsecond_last_name */}
        <div className="">
            <label htmlFor="second_last_name" className="block font-medium text-black 2xl:text-sm text-xs">
                Apellido Materno
            </label>
            <input type="text" name="second_last_name" value={paciente?.second_last_name} onChange={e => set_paciente({ ...paciente, second_last_name: e.target.value })}  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md uppercase" />
        </div>
{/* endJSXsecond_last_name */}
{/* initJSXgender */}
                <div className="col-span-1">
                    <Select label="Seleccionar Genero" options={["M", "F"]} value={paciente?.gender} setValue={e => set_paciente({ ...paciente, gender: e })} />
                </div>
{/* endJSXgender */}
{/* initJSXci */}
        <div className="">
            <label htmlFor="ci" className="block font-medium text-black 2xl:text-sm text-xs">
                Carnet de Indentidad
            </label>
            <input type="text" name="ci" value={paciente?.ci} onChange={e => set_paciente({ ...paciente, ci: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md uppercase" />
        </div>
{/* endJSXci */}
{/* initJSXphone */}
        <div className="">
            <label htmlFor="phone" className="block font-medium text-black 2xl:text-sm text-xs">
                Telefono
            </label>
            <input type="text" name="phone" value={paciente?.phone} onChange={e => set_paciente({ ...paciente, phone: e.target.value })} required pattern="[0-9]+"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXphone */}
{/* initJSXcode */}
        <div className="">
            <label htmlFor="code" className="block font-medium text-black 2xl:text-sm text-xs">
                Codigo Paciente
            </label>
            <input type="text" name="code" value={paciente?.code} onChange={e => set_paciente({ ...paciente, code: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXcode */}
{/* initJSXuser_id */}
                <div className="col-span-1">
                    <Autocomplete label="Seleccionar Usuario" options={user_list} fields={["name"]} value={paciente?.user_id} setValue={e => set_paciente({ ...paciente, user_id: e })} />
                </div>
{/* endJSXuser_id */}
{/* initJSXbirth_date */}
            <div className="">
                <label htmlFor="birth_date" className="block font-medium text-black 2xl:text-sm text-xs">
                    Fecha de Nacimiento
                </label>
                <input type="date" name="birth_date" value={paciente?.birth_date} onChange={e => set_paciente({ ...paciente, birth_date: e.target.value })} required  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md extraclass" />
            </div>
{/* endJSXbirth_date */}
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