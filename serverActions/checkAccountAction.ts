"use server"


//esta interface deberia tener los valores que devuelve el endpoint de iac
interface Props {

        valor1: string | null;
        valor2: string | null;
        error?: string | null;
}



export const checkAccountAction = async( values: {}): Promise<Props> =>{

        
    // La URL podras reeemplazarla por un parametro del .ENV
    //Tambien podrias usar el adapter de axios pero no se si ahora te conviene
  const res = await fetch(`https://iac.awg.digital/subscription/1572/status`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Ejemplo si necesitas token:
      // Authorization: `Bearer ${process.env.API_TOKEN}`,
    },
    body: JSON.stringify(values),
    // cache: 'no-store', 
    // // útil para evitar cache en mutaciones
  })

  if (!res.ok) {
    return { 
        error: `POST /posts -> ${res.status} ${res.statusText}`,
        valor1: null,
        valor2: null 
    }
  }


  return {
    error: null,
    valor1: 'valor1',
    valor2: 'valor2' 
  }
}