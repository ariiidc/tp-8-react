import EmpleadoRow from "./EmpleadoRow";
import CEO from "../assets/CEO.webp"
import CFO from "../assets/CFO.webp"
import CMO from "../assets/CMO.webp"
import CTO from "../assets/CTO.webp"
import marketing from "../assets/marketing.webp"
import backend from "../assets/backend.webp"
const EmpleadoList = () => {
  const empleados = [
    {
      id: 1,
      fullName: "Laya Dueñas",
      title: "CEO",
      department: "Business",
      pic: CEO,
    },
    {
      id: 2,
      fullName: "Astryd Vallés",
      title: "CMO",
      department: "Marketing",
      pic: CMO,
    },
    {
      id: 3,
      fullName: "Federico Meza",
      title: "CFO",
      department: "Business",
      pic: CFO,
    },
    {
      id: 4,
      fullName: "Selena Ocampo",
      title: "CTO",
      department: "Engineering",
      pic: CTO,
    },
    {
      id: 5,
      fullName: "Ariel Jiménez",
      title: "Art Director",
      department: "Marketing",
      pic: marketing,
    },
    {
      id: 6,
      fullName: "Esteban Paredes",
      title: "Backend Dev",
      department: "Engineering",
      pic: backend,
    },
  ];
  return (
    <div className="mx-6 my-4 flex items-center flex-col lg:grid grid-cols-2 justify-items-center">
        
      {empleados.map((empleado) => (
        <EmpleadoRow key={empleado.id} empleado={empleado} />
      ))}
    </div>
  );
};

export default EmpleadoList;
