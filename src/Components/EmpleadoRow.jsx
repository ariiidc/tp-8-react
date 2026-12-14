
import EmpleadoAvatar from './EmpleadoAvatar';


const EmpleadoRow = ({ empleado }) => {
    return (
        <section className=' w-fit p-4 gap-4 flex outline-2 rounded-sm outline-gray-400 items-center justify-center my-0.5 '>
            <EmpleadoAvatar key={empleado.id} empleado={empleado} ></EmpleadoAvatar>
            <div className='gap-4 grid grid-cols-1  '> 
                <h3 className='text-lg flex justify-center font-bold'>{empleado.fullName}</h3>
                <div className='grid grid-cols-1 md:grid-cols-2'>
                <p className='flex justify-center self-center min-w-2'>{empleado.title}</p>
                <p className='min-w-32 ... self-center flex justify-center bg-blue-300 px-4 py-2 rounded-sm font-medium text-white'>{empleado.department}</p>
                </div>
                
            </div>
        </section>
    );
};

export default EmpleadoRow;