import { keralaDistricts, keralaMap, keralaOutline } from "@/lib/kerala-map-data"

export { keralaDistricts, keralaMap, keralaOutline }

export function projectKerala(lat: number, lng: number) {
  return {
    x:
      keralaMap.pad +
      (lng - keralaMap.minLng) * keralaMap.kx * keralaMap.scale,
    y: keralaMap.pad + (keralaMap.maxLat - lat) * keralaMap.scale,
  }
}
