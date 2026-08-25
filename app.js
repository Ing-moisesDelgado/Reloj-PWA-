    /*La instruccion es para buscar el elemnto llamado reloj dentro de mi HTML y guardalo en una constante llamada reloj
     Estructura:
     const + nombre_variable = document.getElementById ("id_del_elemento_html"); 
      que lo obtiene del id="reloj " de html*/

    const reloj = document.getElementById("reloj");


    // Crear la funcion para actualizar la hora 
    function actualizarReloj(){
        


        /* Date es una herramienta  que ya tiene JavaScript para trabajar con fechas y horas 
         new es para crear un nuevo objeto de de fecha y hora 
         por lo tanto dame la hora actual y guardalo en la constante ahora */

        const ahora = new Date();



        // Mostrale al usuario el formato de las horas que el verá 

        const horaFormateada = ahora.toLocaleTimeString("es-MX",
             { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true 

        });

        // Mostrar la hora actualizada en el elemento HTML
        
        reloj.textContent = horaFormateada;



    }

    // Ejecutar esa función

    actualizarReloj();



    // esto es para que funcione, pero falta que se actualice automatiamente cada segundo

    // Estructura setInterval(funcion, tiempo en milisegundos);

    setInterval(actualizarReloj, 1000);

    /*-- ==================================================================================================
                                Verificar si el navegador soporta service worker
                                   para que funcione la aplicacion sin internet
    =====================================================================================================*/
    
    if ('serviceWorker' in navigator) {

        // Espera a que se carguen los elementos 
        window.addEventListener('load', () => {

            // Registrar el service worker
            navigator.serviceWorker
            .register('./service-worker.js')
    
                // se ejecuta si el registro es exitoso 
            .then(() =>{
                console.log("Service Worker registrado correctamente");
            })

            // se ejecuta si el registro falla

            .catch((error) => {
                
            console.log('Error al registrar el service worker:', error);

    });
});
    }

        

    




