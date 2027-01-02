export interface IndiaState {
  name: string;
  code: string; // Official 2-digit GST State Code
  isUT?: boolean;
  deliveryDays: string;
  cities: string[];
}

export const INDIA_STATES: IndiaState[] = [
  {
    name: 'Telangana',
    code: '36',
    deliveryDays: '2–3 days',
    cities: [
      'Hyderabad',
      'Secunderabad',
      'Warangal',
      'Hanamkonda',
      'Nizamabad',
      'Karimnagar',
      'Khammam',
      'Ramagundam',
      'Mahbubnagar',
      'Nalgonda',
      'Adilabad',
      'Suryapet',
      'Siddipet',
      'Miryalaguda',
      'Jagtial',
      'Mancherial',
      'Kamareddy',
      'Kothagudem',
      'Bodhan',
      'Sangareddy',
      'Medak',
      'Vikarabad',
      'Bhongir (Yadadri)',
      'Wanaparthy',
      'Gadwal',
      'Nagarkurnool',
    ],
  },
  {
    name: 'Andhra Pradesh',
    code: '37',
    deliveryDays: '2–4 days',
    cities: [
      'Visakhapatnam',
      'Vijayawada',
      'Guntur',
      'Nellore',
      'Kurnool',
      'Tirupati',
      'Rajahmundry',
      'Kakinada',
      'Kadapa',
      'Anantapur',
      'Eluru',
      'Ongole',
      'Vizianagaram',
      'Srikakulam',
      'Machilipatnam',
      'Tenali',
      'Chittoor',
      'Hindupur',
      'Proddatur',
      'Bhimavaram',
      'Nandyal',
      'Tadepalligudem',
      'Atreyapuram',
      'Amalapuram',
      'Narasaraopet',
      'Madanapalle',
      'Adoni',
    ],
  },
  {
    name: 'Karnataka',
    code: '29',
    deliveryDays: '3–5 days',
    cities: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Dharwad', 'Belagavi', 'Ballari', 'Shivamogga', 'Kalaburagi', 'Udupi', 'Tumakuru'],
  },
  {
    name: 'Tamil Nadu',
    code: '33',
    deliveryDays: '3–5 days',
    cities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore', 'Thanjavur', 'Kanchipuram', 'Hosur'],
  },
  {
    name: 'Maharashtra',
    code: '27',
    deliveryDays: '3–5 days',
    cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati'],
  },
  {
    name: 'Kerala',
    code: '32',
    deliveryDays: '4–6 days',
    cities: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Alappuzha', 'Kottayam', 'Kannur'],
  },
  {
    name: 'Delhi',
    code: '07',
    isUT: true,
    deliveryDays: '3–5 days',
    cities: ['New Delhi', 'Central Delhi', 'South Delhi', 'North Delhi', 'East Delhi', 'West Delhi', 'Dwarka', 'Rohini'],
  },
  {
    name: 'Gujarat',
    code: '24',
    deliveryDays: '4–6 days',
    cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Anand'],
  },
  {
    name: 'Rajasthan',
    code: '08',
    deliveryDays: '5–7 days',
    cities: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar', 'Bhilwara'],
  },
  {
    name: 'Uttar Pradesh',
    code: '09',
    deliveryDays: '5–7 days',
    cities: ['Lucknow', 'Kanpur', 'Varanasi', 'Prayagraj', 'Agra', 'Noida', 'Ghaziabad', 'Ayodhya', 'Mathura', 'Meerut'],
  },
  {
    name: 'West Bengal',
    code: '19',
    deliveryDays: '4–6 days',
    cities: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Kharagpur', 'Darjeeling'],
  },
  {
    name: 'Odisha',
    code: '21',
    deliveryDays: '4–6 days',
    cities: ['Bhubaneswar', 'Cuttack', 'Puri', 'Rourkela', 'Berhampur', 'Sambalpur'],
  },
  {
    name: 'Madhya Pradesh',
    code: '23',
    deliveryDays: '4–6 days',
    cities: ['Bhopal', 'Indore', 'Ujjain', 'Gwalior', 'Jabalpur', 'Sagar', 'Satna'],
  },
  {
    name: 'Bihar',
    code: '10',
    deliveryDays: '5–7 days',
    cities: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Purnia'],
  },
  {
    name: 'Punjab',
    code: '03',
    deliveryDays: '5–7 days',
    cities: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali'],
  },
  {
    name: 'Haryana',
    code: '06',
    deliveryDays: '4–6 days',
    cities: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Hisar', 'Rohtak'],
  },
  {
    name: 'Jharkhand',
    code: '20',
    deliveryDays: '5–7 days',
    cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar'],
  },
  {
    name: 'Chhattisgarh',
    code: '22',
    deliveryDays: '4–6 days',
    cities: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Jagdalpur'],
  },
  {
    name: 'Assam',
    code: '18',
    deliveryDays: '5–7 days',
    cities: ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Tezpur'],
  },
  {
    name: 'Uttarakhand',
    code: '05',
    deliveryDays: '5–7 days',
    cities: ['Dehradun', 'Haridwar', 'Rishikesh', 'Haldwani', 'Nainital'],
  },
  {
    name: 'Himachal Pradesh',
    code: '02',
    deliveryDays: '5–7 days',
    cities: ['Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Kullu'],
  },
  {
    name: 'Goa',
    code: '30',
    deliveryDays: '4–6 days',
    cities: ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda'],
  },
  {
    name: 'Tripura',
    code: '16',
    deliveryDays: '6–8 days',
    cities: ['Agartala', 'Udaipur', 'Dharmanagar'],
  },
  {
    name: 'Meghalaya',
    code: '17',
    deliveryDays: '6–8 days',
    cities: ['Shillong', 'Tura', 'Jowai'],
  },
  {
    name: 'Manipur',
    code: '14',
    deliveryDays: '6–8 days',
    cities: ['Imphal', 'Churachandpur', 'Thoubal'],
  },
  {
    name: 'Nagaland',
    code: '13',
    deliveryDays: '6–8 days',
    cities: ['Kohima', 'Dimapur', 'Mokokchung'],
  },
  {
    name: 'Arunachal Pradesh',
    code: '12',
    deliveryDays: '6–8 days',
    cities: ['Itanagar', 'Naharlagun', 'Tawang'],
  },
  {
    name: 'Mizoram',
    code: '15',
    deliveryDays: '6–8 days',
    cities: ['Aizawl', 'Lunglei', 'Champhai'],
  },
  {
    name: 'Sikkim',
    code: '11',
    deliveryDays: '6–8 days',
    cities: ['Gangtok', 'Namchi', 'Gyalshing'],
  },
  {
    name: 'Jammu and Kashmir',
    code: '01',
    isUT: true,
    deliveryDays: '5–7 days',
    cities: ['Srinagar', 'Jammu', 'Anantnag', 'Udhampur', 'Katra'],
  },
  {
    name: 'Ladakh',
    code: '38',
    isUT: true,
    deliveryDays: '7–10 days',
    cities: ['Leh', 'Kargil'],
  },
  {
    name: 'Chandigarh',
    code: '04',
    isUT: true,
    deliveryDays: '4–6 days',
    cities: ['Chandigarh'],
  },
  {
    name: 'Puducherry',
    code: '34',
    isUT: true,
    deliveryDays: '3–5 days',
    cities: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'],
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    code: '26',
    isUT: true,
    deliveryDays: '4–6 days',
    cities: ['Daman', 'Diu', 'Silvassa'],
  },
  {
    name: 'Andaman and Nicobar Islands',
    code: '35',
    isUT: true,
    deliveryDays: '7–10 days',
    cities: ['Port Blair', 'Havelock Island'],
  },
  {
    name: 'Lakshadweep',
    code: '31',
    isUT: true,
    deliveryDays: '7–10 days',
    cities: ['Kavaratti', 'Agatti', 'Minicoy'],
  },
];

export function findStateByName(name: string): IndiaState | undefined {
  const target = name.trim().toLowerCase();
  return INDIA_STATES.find(
    (s) =>
      s.name.toLowerCase() === target ||
      target.includes(s.name.toLowerCase()) ||
      s.name.toLowerCase().includes(target)
  );
}

export function findStateByCode(code: string): IndiaState | undefined {
  return INDIA_STATES.find((s) => s.code === code.trim());
}

export function getGstTaxMode(stateName: string): 'CGST+SGST' | 'IGST' {
  const st = findStateByName(stateName);
  return st?.code === '36' ? 'CGST+SGST' : 'IGST';
}
