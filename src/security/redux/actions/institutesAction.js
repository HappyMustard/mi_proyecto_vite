import InstitutesData from '../../../../db/security/json/institutes/InstitutesData';

export async function getInstitutesAll() {
	// Usar datos locales en lugar de hacer peticiones al servidor
	console.log('<<INSTITUTES-DATA>>: ', InstitutesData);
	return InstitutesData;
}