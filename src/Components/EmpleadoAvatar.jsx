const EmpleadoAvatar = ({empleado}) => {
    return (
        <div>
           <img src={empleado.pic} alt={empleado.fullName} width={150}></img> 
        </div>
    );
};

export default EmpleadoAvatar;