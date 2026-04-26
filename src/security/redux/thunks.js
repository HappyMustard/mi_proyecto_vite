//NOTA: Este archivo contiene funciones ASYNCRONAS 
//que nos ayuda a obtener la respuesta del servidor 
//y poder mandarla al SLICE y a su estado
import { 
    getInstitutesAll, 
    addInstituto, 
    updateInstituto, 
    deleteInstituto 
} from './actions/institutesAction';
import { 
    SET_DATA_INSTITUTES, 
    ADD_INSTITUTO,
    UPDATE_INSTITUTO,
    DELETE_INSTITUTO
} from './slices/institutesSlice';

export const GET_DATA_START = () => {
    return async (dispatch, getState) => {
        dispatch(
            SET_DATA_INSTITUTES(
                //lo que esta comentado es para cuando se utiliza
                //un reducer que contedra un arreglo de colecciones
                //tal sera el caso como el de catalogos.
                //{
                    //institutesDataArr: await getInstitutesAll(),
                    await getInstitutesAll(),
                //}
            )
        )
    };
};

export const ADD_INSTITUTO_START = (instituto) => {
    return async (dispatch, getState) => {
        try {
            const response = await addInstituto(instituto);
            dispatch(ADD_INSTITUTO(response));
            return response;
        } catch (error) {
            console.error('Error en thunk ADD_INSTITUTO_START:', error);
            throw error;
        }
    };
};

export const UPDATE_INSTITUTO_START = (id, instituto) => {
    return async (dispatch, getState) => {
        try {
            const response = await updateInstituto(id, instituto);
            dispatch(UPDATE_INSTITUTO(response));
            return response;
        } catch (error) {
            console.error('Error en thunk UPDATE_INSTITUTO_START:', error);
            throw error;
        }
    };
};

export const DELETE_INSTITUTO_START = (id) => {
    return async (dispatch, getState) => {
        try {
            await deleteInstituto(id);
            dispatch(DELETE_INSTITUTO(id));
        } catch (error) {
            console.error('Error en thunk DELETE_INSTITUTO_START:', error);
            throw error;
        }
    };
};