import axios from 'axios';

const API_URL = 'http://localhost:3001/api/institutes';

export async function getInstitutesAll() {
	try {
		const { data } = await axios.get(API_URL);
		console.log('<<INSTITUTES-DATA>>: ', data);
		return data;
	} catch (error) {
		console.error('Error al obtener institutos:', error);
		throw error;
	}
}

export async function addInstituto(instituto) {
	try {
		const { data } = await axios.post(API_URL, instituto);
		console.log('Instituto agregado:', data);
		return data;
	} catch (error) {
		console.error('Error al agregar instituto:', error);
		throw error;
	}
}

export async function updateInstituto(id, instituto) {
	try {
		const { data } = await axios.put(`${API_URL}/${id}`, instituto);
		console.log('Instituto actualizado:', data);
		return data;
	} catch (error) {
		console.error('Error al actualizar instituto:', error);
		throw error;
	}
}

export async function deleteInstituto(id) {
	try {
		const { data } = await axios.delete(`${API_URL}/${id}`);
		console.log('Instituto eliminado:', data);
		return data;
	} catch (error) {
		console.error('Error al eliminar instituto:', error);
		throw error;
	}
}