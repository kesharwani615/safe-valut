export const getCountries = async () => {
  const params = new URLSearchParams({
    username:import.meta.env.VITE_GEONAMES_USER
  });

  const res = await fetch(`https://secure.geonames.org/countryInfoJSON?${params}`);
  const data = await res.json();

  return data.geonames;
};

export const getStatesByCountry = async (geonameId: string) => {
  const params = new URLSearchParams({
    geonameId,
    username:import.meta.env.VITE_GEONAMES_USER
  });

  const res = await fetch(`https://secure.geonames.org/childrenJSON?${params}`);
  const data = await res.json();

  return data.geonames;
};

export const getCitiesByState = async (stateCode: string, countryCode: string) => {
  const params = new URLSearchParams({
    q: '',
    adminCode1: stateCode,
    country: countryCode,
    featureClass: 'P',
    maxRows: '100',
    username:import.meta.env.VITE_GEONAMES_USER
  });

  const res = await fetch(`https://secure.geonames.org/searchJSON?${params}`);
  const data = await res.json();

  return data.geonames;
};