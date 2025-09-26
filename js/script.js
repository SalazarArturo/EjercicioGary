const formulario = document.getElementById('formulario_tareas');
const inpTarea = document.getElementById('inp_tarea');
const div = document.getElementById('msjError');
const taskList = document.getElementById('task_list');
const pendientes = document.getElementById('contador_incompletado');

formulario.addEventListener('submit', (e) =>{
    e.preventDefault();
    div.innerHTML = '';
    
    if(validarNuevaTarea(inpTarea.value)){
       
        console.log(`Tarea valida: ${inpTarea.value}`);
        const tarea = {
            "descripcion": inpTarea.value
        };
        const tareas = JSON.parse(localStorage.getItem('tareas')) || [];
        tareas.push(tarea);
        localStorage.setItem('tareas', JSON.stringify(tareas));
        mostrarTareas();
        actualizarContadores();
    }
    else{
        return;
    }
});
taskList.addEventListener('change', (e) =>{
   
    if(e.target.type == 'checkbox'){
        const indice = e.target.id.replace('task','');

        const tareas = JSON.parse(localStorage.getItem('tareas'));
        tareas.splice(indice, 1);
        localStorage.setItem('tareas', JSON.stringify(tareas));
        mostrarTareas();
        actualizarContadores();

    }else if(e.target.tagName == 'BUTTON'){

        if(e.target.textContent == 'Delete'){
            
            const indice = e.target.id.replace('delete','');

            const tareas = JSON.parse(localStorage.getItem('tareas'));
            tareas.splice(indice, 1);
            localStorage.setItem('tareas', JSON.stringify(tareas));
            mostrarTareas();
            actualizarContadores();
        }
    }

});

function validarNuevaTarea(tarea){
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/
    if(tarea.trim() == ''){
        div.style.color = 'red';
        div.innerHTML = '<p>No puede dejar este espacio en blanco</p>';
        return false;
    }
    if(!regex.test(tarea)){
         div.style.color = 'red';
        div.innerHTML = '<p>No puede insertar caracteres especiales o numeros en las tareas</p>';
        return false;
    }
    return true;
}
function mostrarTareas(){

    let fragment = '';
    try {
        const tareas = JSON.parse(localStorage.getItem('tareas'));
         tareas.forEach((element, index) => {
        fragment += `<li class="task">
                    <div>
                        <input type="checkbox" id="task${index}">
                        <label for="task${index}" id="label_tarea${index}">${element.descripcion}</label>
                    </div>
                    <div>
                        <button id="delete${index}">Delete</button>
                        <button id="edit${index}">Edit</button>
                    </div>
                </li>
`
        });
        taskList.innerHTML = fragment;
    } catch (error) {
       console.error(`tenemos un problemou: ${error.message}`);
    }
}
function actualizarContadores(){
    const totalTareas = JSON.parse(localStorage.getItem('tareas'));
    pendientes.textContent = totalTareas.length;
}
