function toRadians(degrees: number) {
  return degrees * (Math.PI / 180);
}
export const calculateDistance = (
  lat1: number,
  long1: number,
  lat2: number,
  long2: number
) => {
  const lat1Rad = toRadians(lat1);
  const long1Rad = toRadians(long1);
  const lat2Rad = toRadians(lat2);
  const long2Rad = toRadians(long2);

  const latDiff = lat1Rad - lat2Rad;
  const longDiff = long1Rad - long2Rad;

  const a =
    Math.sin(latDiff / 2) ** 2 +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(longDiff / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = 3963 * c;

  return d;
};
