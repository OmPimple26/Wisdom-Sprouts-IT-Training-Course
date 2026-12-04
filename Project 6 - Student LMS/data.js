const students = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    phone: "9876543210",
    enrollment: "2021001",
    admission: "2021-12-08",
    image: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    id: 2,
    name: "Ananya Patel",
    email: "ananya.patel@gmail.com",
    phone: "9876543211",
    enrollment: "2021002",
    admission: "2021-12-10",
    image: "https://randomuser.me/api/portraits/women/12.jpg"
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    phone: "9876543212",
    enrollment: "2021003",
    admission: "2022-01-15",
    image: "https://randomuser.me/api/portraits/men/13.jpg"
  },
  {
    id: 4,
    name: "Priya Deshmukh",
    email: "priya.deshmukh@gmail.com",
    phone: "9876543213",
    enrollment: "2021004",
    admission: "2022-02-10",
    image: "https://randomuser.me/api/portraits/women/14.jpg"
  },
  {
    id: 5,
    name: "Amit Kulkarni",
    email: "amit.kulkarni@gmail.com",
    phone: "9876543214",
    enrollment: "2021005",
    admission: "2022-03-12",
    image: "https://randomuser.me/api/portraits/men/15.jpg"
  },
  {
    id: 6,
    name: "Sneha Patil",
    email: "sneha.patil@gmail.com",
    phone: "9876543215",
    enrollment: "2021006",
    admission: "2022-04-05",
    image: "https://randomuser.me/api/portraits/women/16.jpg"
  },
  {
    id: 7,
    name: "Rohan Mehta",
    email: "rohan.mehta@gmail.com",
    phone: "9876543216",
    enrollment: "2021007",
    admission: "2022-05-18",
    image: "https://randomuser.me/api/portraits/men/17.jpg"
  },
  {
    id: 8,
    name: "Pooja Joshi",
    email: "pooja.joshi@gmail.com",
    phone: "9876543217",
    enrollment: "2021008",
    admission: "2022-06-20",
    image: "https://randomuser.me/api/portraits/women/18.jpg"
  },
  {
    id: 9,
    name: "Karan Singh",
    email: "karan.singh@gmail.com",
    phone: "9876543218",
    enrollment: "2021009",
    admission: "2022-07-11",
    image: "https://randomuser.me/api/portraits/men/19.jpg"
  },
  {
    id: 10,
    name: "Neha Gupta",
    email: "neha.gupta@gmail.com",
    phone: "9876543219",
    enrollment: "2021010",
    admission: "2022-08-15",
    image: "https://randomuser.me/api/portraits/women/20.jpg"
  },
  {
    id: 11,
    name: "Aditya Nair",
    email: "aditya.nair@gmail.com",
    phone: "9876543220",
    enrollment: "2021011",
    admission: "2022-09-08",
    image: "https://randomuser.me/api/portraits/men/21.jpg"
  },
  {
    id: 12,
    name: "Kavya Reddy",
    email: "kavya.reddy@gmail.com",
    phone: "9876543221",
    enrollment: "2021012",
    admission: "2022-10-12",
    image: "https://randomuser.me/api/portraits/women/22.jpg"
  },
  {
    id: 13,
    name: "Arjun Malhotra",
    email: "arjun.malhotra@gmail.com",
    phone: "9876543222",
    enrollment: "2021013",
    admission: "2022-11-05",
    image: "https://randomuser.me/api/portraits/men/23.jpg"
  },
  {
    id: 14,
    name: "Isha Shah",
    email: "isha.shah@gmail.com",
    phone: "9876543223",
    enrollment: "2021014",
    admission: "2022-12-01",
    image: "https://randomuser.me/api/portraits/women/24.jpg"
  },
  {
    id: 15,
    name: "Vikram Rao",
    email: "vikram.rao@gmail.com",
    phone: "9876543224",
    enrollment: "2021015",
    admission: "2023-01-10",
    image: "https://randomuser.me/api/portraits/men/25.jpg"
  },
  {
    id: 16,
    name: "Riya Mishra",
    email: "riya.mishra@gmail.com",
    phone: "9876543225",
    enrollment: "2021016",
    admission: "2023-02-14",
    image: "https://randomuser.me/api/portraits/women/26.jpg"
  },
  {
    id: 17,
    name: "Siddharth Joshi",
    email: "siddharth.joshi@gmail.com",
    phone: "9876543226",
    enrollment: "2021017",
    admission: "2023-03-20",
    image: "https://randomuser.me/api/portraits/men/27.jpg"
  },
  {
    id: 18,
    name: "Meera Iyer",
    email: "meera.iyer@gmail.com",
    phone: "9876543227",
    enrollment: "2021018",
    admission: "2023-04-18",
    image: "https://randomuser.me/api/portraits/women/28.jpg"
  },
  {
    id: 19,
    name: "Varun Kapoor",
    email: "varun.kapoor@gmail.com",
    phone: "9876543228",
    enrollment: "2021019",
    admission: "2023-05-22",
    image: "https://randomuser.me/api/portraits/men/29.jpg"
  },
  {
    id: 20,
    name: "Simran Kaur",
    email: "simran.kaur@gmail.com",
    phone: "9876543229",
    enrollment: "2021020",
    admission: "2023-06-15",
    image: "https://randomuser.me/api/portraits/women/30.jpg"
  },
  {
    id: 21,
    name: "Manish Yadav",
    email: "manish.yadav@gmail.com",
    phone: "9876543230",
    enrollment: "2021021",
    admission: "2023-07-12",
    image: "https://randomuser.me/api/portraits/men/31.jpg"
  },
  {
    id: 22,
    name: "Divya Menon",
    email: "divya.menon@gmail.com",
    phone: "9876543231",
    enrollment: "2021022",
    admission: "2023-08-09",
    image: "https://randomuser.me/api/portraits/women/32.jpg"
  },
  {
    id: 23,
    name: "Nikhil Chavan",
    email: "nikhil.chavan@gmail.com",
    phone: "9876543232",
    enrollment: "2021023",
    admission: "2023-09-14",
    image: "https://randomuser.me/api/portraits/men/33.jpg"
  },
  {
    id: 24,
    name: "Aditi Desai",
    email: "aditi.desai@gmail.com",
    phone: "9876543233",
    enrollment: "2021024",
    admission: "2023-10-11",
    image: "https://randomuser.me/api/portraits/women/34.jpg"
  },
  {
    id: 25,
    name: "Saurabh Mishra",
    email: "saurabh.mishra@gmail.com",
    phone: "9876543234",
    enrollment: "2021025",
    admission: "2023-11-16",
    image: "https://randomuser.me/api/portraits/men/35.jpg"
  },
  {
    id: 26,
    name: "Tanvi Pawar",
    email: "tanvi.pawar@gmail.com",
    phone: "9876543235",
    enrollment: "2021026",
    admission: "2023-12-08",
    image: "https://randomuser.me/api/portraits/women/36.jpg"
  },
  {
    id: 27,
    name: "Akash Jadhav",
    email: "akash.jadhav@gmail.com",
    phone: "9876543236",
    enrollment: "2021027",
    admission: "2024-01-12",
    image: "https://randomuser.me/api/portraits/men/37.jpg"
  },
  {
    id: 28,
    name: "Shreya Kulkarni",
    email: "shreya.kulkarni@gmail.com",
    phone: "9876543237",
    enrollment: "2021028",
    admission: "2024-02-19",
    image: "https://randomuser.me/api/portraits/women/38.jpg"
  },
  {
    id: 29,
    name: "Ritesh Patil",
    email: "ritesh.patil@gmail.com",
    phone: "9876543238",
    enrollment: "2021029",
    admission: "2024-03-15",
    image: "https://randomuser.me/api/portraits/men/39.jpg"
  },
  {
    id: 30,
    name: "Nisha Kumari",
    email: "nisha.kumari@gmail.com",
    phone: "9876543239",
    enrollment: "2021030",
    admission: "2024-04-10",
    image: "https://randomuser.me/api/portraits/women/40.jpg"
  }
];

export default students;
