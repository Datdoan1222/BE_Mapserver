export type OsmReverseGeocodeResult = {
  place_id: number;
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  display_name: string;
  boundingbox: [string, string, string, string];
  address: Record<string, string>;
};

function cleanName(name?: string | null): string | null {
  if (!name) return null;
  return name
    .replace(/^(tỉnh|thành phố)\s+/i, '')
    .replace(/^(quận|huyện|thị xã)\s+/i, '')
    .replace(/^(xã|phường|thị trấn)\s+/i, '')
    .replace(/\s+(tỉnh|thành phố|quận|huyện|xã|phường|thị trấn)$/i, '')
    .trim();
}

export function convertOsmReverseGeocodeToGoogleFormat(
  osm: OsmReverseGeocodeResult,
) {
  const {
    place_id,
    osm_type,
    osm_id,
    lat,
    lon,
    boundingbox,
    display_name,
    address,
  } = osm;

  const address_components = Object.entries(address).map(([_, value]) => ({
    long_name: value,
    short_name: value,
  }));

  const rawProvince =
    address.province ||
    address.state ||
    address.region ||
    address.city ||
    address.county ||
    null;

  const rawDistrict =
    address.city_district || address.district || address.county || null;

  const rawCommune =
    address.suburb ||
    address.neighbourhood ||
    address.hamlet ||
    address.quarter ||
    null;

  const province = cleanName(rawProvince);
  const district = cleanName(rawDistrict);
  const commune = cleanName(rawCommune);

  return {
    plus_code: {},
    results: [
      {
        address_components,
        formatted_address: display_name,
        geometry: {
          location: {
            lat: parseFloat(lat),
            lng: parseFloat(lon),
          },
        },
        place_id: place_id.toString(),
        reference: `${osm_type}/${osm_id}`,
        plus_code: {},
        types: ['geocode'],
        name: address.road || display_name,
        address: [commune, district, province].filter(Boolean).join(', '),
        compound: {
          district,
          commune,
          province,
        },
      },
    ],
    status: 'OK',
  };
}

export function transformNominatimList(osmList: any[]) {
  return osmList.map((osm) => {
    const { place_id, osm_type, osm_id, lat, lon, display_name, address } = osm;

    const rawProvince =
      address.province ||
      address.state ||
      address.region ||
      address.city ||
      address.county ||
      null;

    const rawDistrict =
      address.city_district || address.district || address.county || null;

    const rawCommune =
      address.suburb ||
      address.neighbourhood ||
      address.hamlet ||
      address.quarter ||
      address.town ||
      null;

    const province = cleanName(rawProvince);
    const district = cleanName(rawDistrict);
    const commune = cleanName(rawCommune);

    return {
      formatted_address: display_name,
      geometry: {
        location: {
          lat: parseFloat(lat),
          lng: parseFloat(lon),
        },
      },
      place_id: place_id.toString(),
      reference: `${osm_type}/${osm_id}`,
      name:
        address.amenity ||
        address.road ||
        address.building ||
        osm.name ||
        display_name,
      address: [commune, district, province].filter(Boolean).join(', '),
      compound: {
        district,
        commune,
        province,
      },
    };
  });
}
