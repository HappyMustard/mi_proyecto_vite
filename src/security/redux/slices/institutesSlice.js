import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    //DATA
	institutesDataArr: [],
   
   //SELECCIONES
   //instituteDataObj: {},
    //BOOLEANS/VARIABLES
}
const institutesSlice = createSlice({
	name: 'INSTITUTES',
	initialState,
	reducers: {
		SET_DATA_INSTITUTES: (state, action) => { 			
                        console.log('<<REDUX-REDUCER>>:<<SET_DATA_INSTITUTES>>', action.payload);
			//state.institutesDataArr = action.payload.institutesDataArr;
			state.institutesDataArr = action.payload
		},
		ADD_INSTITUTO: (state, action) => {
			console.log('<<REDUX-REDUCER>>:<<ADD_INSTITUTO>>', action.payload);
			state.institutesDataArr.push(action.payload);
		},
		UPDATE_INSTITUTO: (state, action) => {
			console.log('<<REDUX-REDUCER>>:<<UPDATE_INSTITUTO>>', action.payload);
			const index = state.institutesDataArr.findIndex(
				(inst) => inst.IdInstitutoOK === action.payload.IdInstitutoOK
			);
			if (index !== -1) {
				state.institutesDataArr[index] = action.payload;
			}
		},
		DELETE_INSTITUTO: (state, action) => {
			console.log('<<REDUX-REDUCER>>:<<DELETE_INSTITUTO>>', action.payload);
			state.institutesDataArr = state.institutesDataArr.filter(
				(inst) => inst.IdInstitutoOK !== action.payload
			);
		},
    }
}
);
export const {
	SET_DATA_INSTITUTES,
	ADD_INSTITUTO,
	UPDATE_INSTITUTO,
	DELETE_INSTITUTO,
    //ADD_PRODUCT_SELECTED,
    //SWITCH_STATE,
} = institutesSlice.actions;
export default institutesSlice.reducer;