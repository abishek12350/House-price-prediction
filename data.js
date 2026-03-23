/* =============================================
   data.js — All Indian States, Districts & Cost Multipliers
   ============================================= */

const INDIA_DATA = {
  "Andhra Pradesh": {
    multiplier: 1.25,
    districts: ["Alluri Sitharama Raju","Anakapalli","Anantapur","Annamayya","Bapatla","Chittoor","Dr. B.R. Ambedkar Konaseema","East Godavari","Eluru","Guntur","Kakinada","Krishna","Kurnool","Nandyal","NTR","Palnadu","Parvathipuram Manyam","Prakasam","Srikakulam","Sri Potti Sriramulu Nellore","Tirupati","Visakhapatnam","Vizianagaram","West Godavari","YSR Kadapa"]
  },
  "Arunachal Pradesh": {
    multiplier: 1.45,
    districts: ["Anjaw","Changlang","Dibang Valley","East Kameng","East Siang","Kamle","Kra Daadi","Kurung Kumey","Lepa Rada","Lohit","Longding","Lower Dibang Valley","Lower Siang","Lower Subansiri","Namsai","Pakke Kessang","Papum Pare","Shi Yomi","Siang","Tawang","Tirap","Upper Siang","Upper Subansiri","West Kameng","West Siang"]
  },
  "Assam": {
    multiplier: 1.15,
    districts: ["Bajali","Baksa","Barpeta","Biswanath","Bongaigaon","Cachar","Charaideo","Chirang","Darrang","Dhemaji","Dhubri","Dibrugarh","Dima Hasao","Goalpara","Golaghat","Hailakandi","Hojai","Jorhat","Kamrup","Kamrup Metropolitan","Karbi Anglong","Karimganj","Kokrajhar","Lakhimpur","Majuli","Morigaon","Nagaon","Nalbari","Sivasagar","Sonitpur","South Salmara-Mankachar","Tamulpur","Tinsukia","Udalguri","West Karbi Anglong"]
  },
  "Bihar": {
    multiplier: 1.0,
    districts: ["Araria","Arwal","Aurangabad","Banka","Begusarai","Bhagalpur","Bhojpur","Buxar","Darbhanga","East Champaran","Gaya","Gopalganj","Jamui","Jehanabad","Kaimur","Katihar","Khagaria","Kishanganj","Lakhisarai","Madhepura","Madhubani","Munger","Muzaffarpur","Nalanda","Nawada","Patna","Purnia","Rohtas","Saharsa","Samastipur","Saran","Sheikhpura","Sheohar","Sitamarhi","Siwan","Supaul","Vaishali","West Champaran"]
  },
  "Chhattisgarh": {
    multiplier: 1.05,
    districts: ["Balod","Baloda Bazar","Balrampur","Bastar","Bemetara","Bijapur","Bilaspur","Dantewada","Dhamtari","Durg","Gariaband","Gaurela-Pendra-Marwahi","Janjgir-Champa","Jashpur","Kabirdham","Kanker","Khairagarh","Kondagaon","Korba","Koriya","Mahasamund","Manendragarh","Mohla-Manpur","Mungeli","Narayanpur","Raigarh","Raipur","Rajnandgaon","Sakti","Sarangarh-Bilaigarh","Sukma","Surajpur","Surguja"]
  },
  "Goa": {
    multiplier: 1.55,
    districts: ["North Goa","South Goa"]
  },
  "Gujarat": {
    multiplier: 1.3,
    districts: ["Ahmedabad","Amreli","Anand","Aravalli","Banaskantha","Bharuch","Bhavnagar","Botad","Chhota Udaipur","Dahod","Dang","Devbhoomi Dwarka","Gandhinagar","Gir Somnath","Jamnagar","Junagadh","Kheda","Kutch","Mahisagar","Mehsana","Morbi","Narmada","Navsari","Panchmahal","Patan","Porbandar","Rajkot","Sabarkantha","Surat","Surendranagar","Tapi","Vadodara","Valsad"]
  },
  "Haryana": {
    multiplier: 1.35,
    districts: ["Ambala","Bhiwani","Charkhi Dadri","Faridabad","Fatehabad","Gurugram","Hisar","Jhajjar","Jind","Kaithal","Karnal","Kurukshetra","Mahendragarh","Nuh","Palwal","Panchkula","Panipat","Rewari","Rohtak","Sirsa","Sonipat","Yamunanagar"]
  },
  "Himachal Pradesh": {
    multiplier: 1.4,
    districts: ["Bilaspur","Chamba","Hamirpur","Kangra","Kinnaur","Kullu","Lahaul and Spiti","Mandi","Shimla","Sirmaur","Solan","Una"]
  },
  "Jharkhand": {
    multiplier: 1.05,
    districts: ["Bokaro","Chatra","Deoghar","Dhanbad","Dumka","East Singhbhum","Garhwa","Giridih","Godda","Gumla","Hazaribagh","Jamtara","Khunti","Koderma","Latehar","Lohardaga","Pakur","Palamu","Ramgarh","Ranchi","Sahebganj","Seraikela Kharsawan","Simdega","West Singhbhum"]
  },
  "Karnataka": {
    multiplier: 1.4,
    districts: ["Bagalkot","Ballari","Belagavi","Bengaluru Rural","Bengaluru Urban","Bidar","Chamarajanagar","Chikkaballapur","Chikkamagaluru","Chitradurga","Dakshina Kannada","Davanagere","Dharwad","Gadag","Hassan","Haveri","Kalaburagi","Kodagu","Kolar","Koppal","Mandya","Mysuru","Raichur","Ramanagara","Shivamogga","Tumakuru","Udupi","Uttara Kannada","Vijayapura","Yadgir"]
  },
  "Kerala": {
    multiplier: 1.5,
    districts: ["Alappuzha","Ernakulam","Idukki","Kannur","Kasaragod","Kollam","Kottayam","Kozhikode","Malappuram","Palakkad","Pathanamthitta","Thiruvananthapuram","Thrissur","Wayanad"]
  },
  "Madhya Pradesh": {
    multiplier: 1.05,
    districts: ["Agar Malwa","Alirajpur","Anuppur","Ashoknagar","Balaghat","Barwani","Betul","Bhind","Bhopal","Burhanpur","Chhatarpur","Chhindwara","Damoh","Datia","Dewas","Dhar","Dindori","Guna","Gwalior","Harda","Hoshangabad","Indore","Jabalpur","Jhabua","Katni","Khandwa","Khargone","Mandla","Mandsaur","Morena","Narsinghpur","Neemuch","Niwari","Panna","Raisen","Rajgarh","Ratlam","Rewa","Sagar","Satna","Sehore","Seoni","Shahdol","Shajapur","Sheopur","Shivpuri","Sidhi","Singrauli","Tikamgarh","Ujjain","Umaria","Vidisha"]
  },
  "Maharashtra": {
    multiplier: 1.6,
    districts: ["Ahmednagar","Akola","Amravati","Aurangabad","Beed","Bhandara","Buldhana","Chandrapur","Dhule","Gadchiroli","Gondia","Hingoli","Jalgaon","Jalna","Kolhapur","Latur","Mumbai City","Mumbai Suburban","Nagpur","Nanded","Nandurbar","Nashik","Osmanabad","Palghar","Parbhani","Pune","Raigad","Ratnagiri","Sangli","Satara","Sindhudurg","Solapur","Thane","Wardha","Washim","Yavatmal"]
  },
  "Manipur": {
    multiplier: 1.3,
    districts: ["Bishnupur","Chandel","Churachandpur","Imphal East","Imphal West","Jiribam","Kakching","Kamjong","Kangpokpi","Noney","Pherzawl","Senapati","Tamenglong","Tengnoupal","Thoubal","Ukhrul"]
  },
  "Meghalaya": {
    multiplier: 1.35,
    districts: ["East Garo Hills","East Jaintia Hills","East Khasi Hills","Eastern West Khasi Hills","North Garo Hills","Ri Bhoi","South Garo Hills","South West Garo Hills","South West Khasi Hills","West Garo Hills","West Jaintia Hills","West Khasi Hills"]
  },
  "Mizoram": {
    multiplier: 1.45,
    districts: ["Aizawl","Champhai","Hnahthial","Khawzawl","Kolasib","Lawngtlai","Lunglei","Mamit","Saitual","Serchhip","Siaha"]
  },
  "Nagaland": {
    multiplier: 1.4,
    districts: ["Chumoukedima","Dimapur","Kiphire","Kohima","Longleng","Mokokchung","Mon","Niuland","Noklak","Peren","Phek","Shamator","Tseminyu","Tuensang","Wokha","Zunheboto"]
  },
  "Odisha": {
    multiplier: 1.05,
    districts: ["Angul","Balangir","Balasore","Bargarh","Bhadrak","Boudh","Cuttack","Deogarh","Dhenkanal","Gajapati","Ganjam","Jagatsinghpur","Jajpur","Jharsuguda","Kalahandi","Kandhamal","Kendrapara","Kendujhar","Khordha","Koraput","Malkangiri","Mayurbhanj","Nabarangpur","Nayagarh","Nuapada","Puri","Rayagada","Sambalpur","Subarnapur","Sundargarh"]
  },
  "Punjab": {
    multiplier: 1.3,
    districts: ["Amritsar","Barnala","Bathinda","Faridkot","Fatehgarh Sahib","Fazilka","Ferozepur","Gurdaspur","Hoshiarpur","Jalandhar","Kapurthala","Ludhiana","Malerkotla","Mansa","Moga","Mohali","Muktsar","Pathankot","Patiala","Rupnagar","Sangrur","Shaheed Bhagat Singh Nagar","Tarn Taran"]
  },
  "Rajasthan": {
    multiplier: 1.15,
    districts: ["Ajmer","Alwar","Banswara","Baran","Barmer","Bharatpur","Bhilwara","Bikaner","Bundi","Chittorgarh","Churu","Dausa","Dholpur","Dungarpur","Hanumangarh","Jaipur","Jaisalmer","Jalore","Jhalawar","Jhunjhunu","Jodhpur","Karauli","Kota","Nagaur","Pali","Pratapgarh","Rajsamand","Sawai Madhopur","Sikar","Sirohi","Sri Ganganagar","Tonk","Udaipur"]
  },
  "Sikkim": {
    multiplier: 1.5,
    districts: ["East Sikkim","North Sikkim","Pakyong","Soreng","South Sikkim","West Sikkim"]
  },
  "Tamil Nadu": {
    multiplier: 1.35,
    districts: ["Ariyalur","Chengalpattu","Chennai","Coimbatore","Cuddalore","Dharmapuri","Dindigul","Erode","Kallakurichi","Kancheepuram","Kanyakumari","Karur","Krishnagiri","Madurai","Mayiladuthurai","Nagapattinam","Namakkal","Nilgiris","Perambalur","Pudukkottai","Ramanathapuram","Ranipet","Salem","Sivaganga","Tenkasi","Thanjavur","Theni","Thoothukudi","Tiruchirappalli","Tirunelveli","Tirupathur","Tiruppur","Tiruvallur","Tiruvannamalai","Tiruvarur","Vellore","Viluppuram","Virudhunagar"]
  },
  "Telangana": {
    multiplier: 1.35,
    districts: ["Adilabad","Bhadradri Kothagudem","Hanumakonda","Hyderabad","Jagtial","Jangaon","Jayashankar Bhupalpally","Jogulamba Gadwal","Kamareddy","Karimnagar","Khammam","Kumuram Bheem","Mahabubabad","Mahabubnagar","Mancherial","Medak","Medchal-Malkajgiri","Mulugu","Nagarkurnool","Nalgonda","Narayanpet","Nirmal","Nizamabad","Peddapalli","Rajanna Sircilla","Rangareddy","Sangareddy","Siddipet","Suryapet","Vikarabad","Wanaparthy","Warangal","Yadadri Bhuvanagiri"]
  },
  "Tripura": {
    multiplier: 1.2,
    districts: ["Dhalai","Gomati","Khowai","North Tripura","Sepahijala","South Tripura","Unakoti","West Tripura"]
  },
  "Uttar Pradesh": {
    multiplier: 1.1,
    districts: ["Agra","Aligarh","Ambedkar Nagar","Amethi","Amroha","Auraiya","Ayodhya","Azamgarh","Baghpat","Bahraich","Ballia","Balrampur","Banda","Barabanki","Bareilly","Basti","Bhadohi","Bijnor","Budaun","Bulandshahr","Chandauli","Chitrakoot","Deoria","Etah","Etawah","Farrukhabad","Fatehpur","Firozabad","Gautam Buddha Nagar","Ghaziabad","Ghazipur","Gonda","Gorakhpur","Hamirpur","Hapur","Hardoi","Hathras","Jalaun","Jaunpur","Jhansi","Kannauj","Kanpur Dehat","Kanpur Nagar","Kasganj","Kaushambi","Kheri","Kushinagar","Lalitpur","Lucknow","Maharajganj","Mahoba","Mainpuri","Mathura","Mau","Meerut","Mirzapur","Moradabad","Muzaffarnagar","Pilibhit","Pratapgarh","Prayagraj","Rae Bareli","Rampur","Saharanpur","Sambhal","Sant Kabir Nagar","Shahjahanpur","Shamli","Shravasti","Siddharthnagar","Sitapur","Sonbhadra","Sultanpur","Unnao","Varanasi"]
  },
  "Uttarakhand": {
    multiplier: 1.3,
    districts: ["Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital","Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"]
  },
  "West Bengal": {
    multiplier: 1.2,
    districts: ["Alipurduar","Bankura","Birbhum","Cooch Behar","Dakshin Dinajpur","Darjeeling","Hooghly","Howrah","Jalpaiguri","Jhargram","Kalimpong","Kolkata","Maldah","Murshidabad","Nadia","North 24 Parganas","Paschim Bardhaman","Paschim Medinipur","Purba Bardhaman","Purba Medinipur","Purulia","South 24 Parganas","Uttar Dinajpur"]
  },
  "Andaman and Nicobar Islands": {
    multiplier: 1.7,
    districts: ["Nicobar","North and Middle Andaman","South Andaman"]
  },
  "Chandigarh": {
    multiplier: 1.5,
    districts: ["Chandigarh"]
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    multiplier: 1.4,
    districts: ["Dadra and Nagar Haveli","Daman","Diu"]
  },
  "Delhi": {
    multiplier: 1.65,
    districts: ["Central Delhi","East Delhi","New Delhi","North Delhi","North East Delhi","North West Delhi","Shahdara","South Delhi","South East Delhi","South West Delhi","West Delhi"]
  },
  "Jammu and Kashmir": {
    multiplier: 1.4,
    districts: ["Anantnag","Bandipora","Baramulla","Budgam","Doda","Ganderbal","Jammu","Kathua","Kishtwar","Kulgam","Kupwara","Poonch","Pulwama","Rajouri","Ramban","Reasi","Samba","Shopian","Srinagar","Udhampur"]
  },
  "Ladakh": {
    multiplier: 1.75,
    districts: ["Kargil","Leh"]
  },
  "Lakshadweep": {
    multiplier: 1.8,
    districts: ["Lakshadweep"]
  },
  "Puducherry": {
    multiplier: 1.3,
    districts: ["Karaikal","Mahe","Puducherry","Yanam"]
  }
};

// District-level cost tweak (±10% over state base)
const DISTRICT_TWEAKS = {
  // High-cost metro districts
  "Chennai": 1.12, "Mumbai City": 1.2, "Mumbai Suburban": 1.15,
  "Bengaluru Urban": 1.15, "Hyderabad": 1.12, "Pune": 1.1,
  "Kolkata": 1.1, "Ahmedabad": 1.08, "Surat": 1.05,
  "New Delhi": 1.18, "Gurugram": 1.15, "Noida (Gautam Buddha Nagar)": 1.15,
  "Thane": 1.1, "Palghar": 1.05,
  // Remote / Hill districts (costlier due to transport)
  "Lahaul and Spiti": 1.2, "Kinnaur": 1.15, "Leh": 1.25,
  "Kargil": 1.2, "Tawang": 1.2, "North Sikkim": 1.15,
  "Anjaw": 1.15, "Dibang Valley": 1.15,
  // Lower cost rural
  "Araria": 0.95, "Sheohar": 0.93, "Sitamarhi": 0.94,
  "Malkangiri": 0.95, "Nabarangpur": 0.95,
};

function getDistrictMultiplier(district) {
  return DISTRICT_TWEAKS[district] || 1.0;
}

// Worker daily wage by state (₹/day per worker, unskilled)
const WORKER_DAILY_WAGE = {
  "Delhi": 750, "Maharashtra": 700, "Goa": 800,
  "Karnataka": 650, "Kerala": 900, "Tamil Nadu": 650,
  "Telangana": 600, "Andhra Pradesh": 580, "Gujarat": 620,
  "Rajasthan": 500, "Uttar Pradesh": 480, "Bihar": 450,
  "Madhya Pradesh": 490, "Chhattisgarh": 480, "Odisha": 480,
  "West Bengal": 530, "Punjab": 620, "Haryana": 640,
  "Himachal Pradesh": 600, "Uttarakhand": 570, "Jharkhand": 470,
  "Assam": 510, "Meghalaya": 520, "Manipur": 530,
  "Mizoram": 560, "Nagaland": 550, "Arunachal Pradesh": 540,
  "Tripura": 510, "Sikkim": 620, "Andaman and Nicobar Islands": 850,
  "Chandigarh": 700, "Jammu and Kashmir": 580, "Ladakh": 650,
  "Puducherry": 620, "Lakshadweep": 900,
  "Dadra and Nagar Haveli and Daman and Diu": 600,
};

function getWorkerWage(state) {
  return WORKER_DAILY_WAGE[state] || 550;
}
