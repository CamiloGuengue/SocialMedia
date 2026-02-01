const URL = 'http://localhost:3000'


//GET
export async function fetchGet(section) {
    try{
        const res = await fetch(`${URL}/${section}`);
        return await res.json();
    }catch (error){
        console.error('error en GET:',error)
    }
    
}

