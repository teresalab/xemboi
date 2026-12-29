import type { T } from '../i18n';
import { ZONE_NORTH_VN as N, ZONE_SOUTH_VN as S } from '../lib/time';
export interface Place { name: T; zone: string; lat: number; lon: number }
const p = (en: string, vi: string, zone: string, lat: number, lon: number): Place => ({ name: [en, vi], zone, lat, lon });
/** Vietnamese places north of the 17th parallel use the northern clock history. */
export const PLACES: readonly Place[] = [
  p('Ho Chi Minh City (Saigon), Vietnam', 'TP. Hồ Chí Minh (Sài Gòn)', S, 10.7769, 106.7009), p('Hanoi, Vietnam', 'Hà Nội', N, 21.0285, 105.8542),
  p('Da Nang, Vietnam', 'Đà Nẵng', S, 16.0544, 108.2022), p('Hai Phong, Vietnam', 'Hải Phòng', N, 20.8449, 106.6881), p('Can Tho, Vietnam', 'Cần Thơ', S, 10.0452, 105.7469),
  p('Hue, Vietnam', 'Huế', S, 16.4637, 107.5909), p('Bien Hoa, Vietnam', 'Biên Hòa', S, 10.9574, 106.8427), p('Nha Trang, Vietnam', 'Nha Trang', S, 12.2388, 109.1967),
  p('Da Lat, Vietnam', 'Đà Lạt', S, 11.9404, 108.4583), p('Buon Ma Thuot, Vietnam', 'Buôn Ma Thuột', S, 12.6667, 108.05), p('Quy Nhon, Vietnam', 'Quy Nhơn', S, 13.782, 109.2197),
  p('Vung Tau, Vietnam', 'Vũng Tàu', S, 10.346, 107.0843), p('My Tho, Vietnam', 'Mỹ Tho', S, 10.36, 106.36), p('Long Xuyen, Vietnam', 'Long Xuyên', S, 10.3864, 105.4352),
  p('Rach Gia, Vietnam', 'Rạch Giá', S, 10.0125, 105.0809), p('Ca Mau, Vietnam', 'Cà Mau', S, 9.1768, 105.1524), p('Pleiku, Vietnam', 'Pleiku', S, 13.9833, 108.0),
  p('Phan Thiet, Vietnam', 'Phan Thiết', S, 10.9289, 108.1021), p('Tay Ninh, Vietnam', 'Tây Ninh', S, 11.31, 106.0983), p('Quang Ngai, Vietnam', 'Quảng Ngãi', S, 15.1205, 108.7923),
  p('Vinh, Vietnam', 'Vinh (Nghệ An)', N, 18.6796, 105.6813), p('Thanh Hoa, Vietnam', 'Thanh Hóa', N, 19.8067, 105.7852), p('Nam Dinh, Vietnam', 'Nam Định', N, 20.4388, 106.1621),
  p('Thai Nguyen, Vietnam', 'Thái Nguyên', N, 21.5942, 105.8482), p('Ha Long, Vietnam', 'Hạ Long', N, 20.9517, 107.0748), p('Lao Cai, Vietnam', 'Lào Cai', N, 22.4856, 103.9707),
  p('Dong Hoi, Vietnam', 'Đồng Hới', N, 17.4689, 106.6223), p('Ha Tinh, Vietnam', 'Hà Tĩnh', N, 18.3428, 105.9057), p('Dien Bien Phu, Vietnam', 'Điện Biên Phủ', N, 21.386, 103.023),
  p('Bangkok, Thailand', 'Bangkok, Thái Lan', 'Asia/Bangkok', 13.7563, 100.5018), p('Phnom Penh, Cambodia', 'Phnom Penh, Campuchia', 'Asia/Phnom_Penh', 11.5564, 104.9282),
  p('Vientiane, Laos', 'Viêng Chăn, Lào', 'Asia/Vientiane', 17.9757, 102.6331), p('Singapore', 'Singapore', 'Asia/Singapore', 1.3521, 103.8198), p('Kuala Lumpur, Malaysia', 'Kuala Lumpur, Malaysia', 'Asia/Kuala_Lumpur', 3.139, 101.6869),
  p('Jakarta, Indonesia', 'Jakarta, Indonesia', 'Asia/Jakarta', -6.2088, 106.8456), p('Manila, Philippines', 'Manila, Philippines', 'Asia/Manila', 14.5995, 120.9842), p('Hong Kong', 'Hồng Kông', 'Asia/Hong_Kong', 22.3193, 114.1694),
  p('Taipei, Taiwan', 'Đài Bắc, Đài Loan', 'Asia/Taipei', 25.033, 121.5654), p('Beijing, China', 'Bắc Kinh, Trung Quốc', 'Asia/Shanghai', 39.9042, 116.4074), p('Shanghai, China', 'Thượng Hải, Trung Quốc', 'Asia/Shanghai', 31.2304, 121.4737),
  p('Seoul, South Korea', 'Seoul, Hàn Quốc', 'Asia/Seoul', 37.5665, 126.978), p('Tokyo, Japan', 'Tokyo, Nhật Bản', 'Asia/Tokyo', 35.6762, 139.6503), p('Osaka, Japan', 'Osaka, Nhật Bản', 'Asia/Tokyo', 34.6937, 135.5023),
  p('Delhi, India', 'Delhi, Ấn Độ', 'Asia/Kolkata', 28.6139, 77.209), p('Dubai, UAE', 'Dubai, UAE', 'Asia/Dubai', 25.2048, 55.2708), p('Moscow, Russia', 'Moskva, Nga', 'Europe/Moscow', 55.7558, 37.6173),
  p('Berlin, Germany', 'Berlin, Đức', 'Europe/Berlin', 52.52, 13.405), p('Paris, France', 'Paris, Pháp', 'Europe/Paris', 48.8566, 2.3522), p('London, United Kingdom', 'London, Anh', 'Europe/London', 51.5074, -0.1278),
  p('Prague, Czechia', 'Praha, Séc', 'Europe/Prague', 50.0755, 14.4378), p('Warsaw, Poland', 'Warszawa, Ba Lan', 'Europe/Warsaw', 52.2297, 21.0122), p('Madrid, Spain', 'Madrid, Tây Ban Nha', 'Europe/Madrid', 40.4168, -3.7038),
  p('Rome, Italy', 'Roma, Ý', 'Europe/Rome', 41.9028, 12.4964), p('Amsterdam, Netherlands', 'Amsterdam, Hà Lan', 'Europe/Amsterdam', 52.3676, 4.9041), p('Oslo, Norway', 'Oslo, Na Uy', 'Europe/Oslo', 59.9139, 10.7522),
  p('Cairo, Egypt', 'Cairo, Ai Cập', 'Africa/Cairo', 30.0444, 31.2357), p('Johannesburg, South Africa', 'Johannesburg, Nam Phi', 'Africa/Johannesburg', -26.2041, 28.0473),
  p('New York, USA', 'New York, Mỹ', 'America/New_York', 40.7128, -74.006), p('Houston, USA', 'Houston, Mỹ', 'America/Chicago', 29.7604, -95.3698), p('Chicago, USA', 'Chicago, Mỹ', 'America/Chicago', 41.8781, -87.6298),
  p('Denver, USA', 'Denver, Mỹ', 'America/Denver', 39.7392, -104.9903), p('Los Angeles, USA', 'Los Angeles, Mỹ', 'America/Los_Angeles', 34.0522, -118.2437), p('San Jose, USA', 'San Jose, Mỹ', 'America/Los_Angeles', 37.3382, -121.8863),
  p('Seattle, USA', 'Seattle, Mỹ', 'America/Los_Angeles', 47.6062, -122.3321), p('Toronto, Canada', 'Toronto, Canada', 'America/Toronto', 43.6532, -79.3832), p('Vancouver, Canada', 'Vancouver, Canada', 'America/Vancouver', 49.2827, -123.1207),
  p('Mexico City, Mexico', 'Mexico City, Mexico', 'America/Mexico_City', 19.4326, -99.1332), p('São Paulo, Brazil', 'São Paulo, Brazil', 'America/Sao_Paulo', -23.5505, -46.6333),
  p('Sydney, Australia', 'Sydney, Úc', 'Australia/Sydney', -33.8688, 151.2093), p('Melbourne, Australia', 'Melbourne, Úc', 'Australia/Melbourne', -37.8136, 144.9631), p('Auckland, New Zealand', 'Auckland, New Zealand', 'Pacific/Auckland', -36.8509, 174.7645),
];
