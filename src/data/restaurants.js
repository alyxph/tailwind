// Data restoran terpusat untuk dynamic routing
export const restaurants = [
    {
        id: 1,
        name: 'Salome Cap Noah',
        category: 'Street Food',
        price: 'Rp 5.000 - 60.000',
        description: 'Salome paling terkenal di Balikpapan. Nikmati pentol premium yang lembut dan penuh rasa daging, dibalut dalam bumbu khas yang gurih. Tersedia varian original dan sambal, cocok untuk camilan atau makanan utama.',
        location: 'Blk. F3 No.14A, Gunung Samarinda, Kec. Balikpapan Utara, Kota Balikpapan, Kalimantan Timur 76125',
        hours: '10:00 - 22:00',
        phone: '-',
        image: 'https://lh3.googleusercontent.com/p/AF1QipN814CWQvUNbKHKK-7uRasGHoVREwxz8MmKYsKh=s1360-w1360-h1020-rw',
        gallery: [
            'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/c75ddc29-eec4-46a5-b49b-5ea2759bfb14_Go-Biz_20201023_201957.jpeg',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXdbH0oKNp9QP24n-QCaTpTg3po35JsOxmyA&s',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTAwPfeV2m8O1rqsuFxs6jIyETqGF3WI1XBA&s'
        ],
        specialMenu: [
            'Salome C.N.B (Bintang di Surga) - Rp 12.500',
            'Salome C.N.D (Dilema Besar) - Rp 24.500',
            'Salome C.N.W (Walau Habis Terang) - Rp 45.000',
            'Salome C.N.A (Aku dan Bintang) - Rp 9.000'
        ],
        mapEmbed: 'https://maps.google.com/maps?q=Salome%20Cap%20Noah%20Balikpapan&t=&z=15&ie=UTF8&iwloc=&output=embed'
    },
    {
        id: 2,
        name: 'Restoran Kepiting Dandito',
        category: 'Makanan Berat',
        price: 'Rp 75.000 - 200.000',
        description: 'Restoran seafood legendaris dengan kepiting saus padang yang menjadi ikon Balikpapan. Hidangan laut segar dengan cita rasa yang telah teruji selama puluhan tahun.',
        location: 'Jl. Marsma Iswahyudi No. 71, Sungai Nangka, Balikpapan Selatan, Kota Balikpapan, Kalimantan Timur 76114',
        hours: '08:00 - 20:00',
        phone: '0811-532-368',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6FYvfZEPWUD5OeEplsxZOBUW37clsrqf8Wg&s',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6FYvfZEPWUD5OeEplsxZOBUW37clsrqf8Wg&s',
            'https://lh3.googleusercontent.com/p/AF1QipOVY_3K3NsVVjYzMKj3N8TlHc2GlJD8xdBZMxQx=s1360-w1360-h1020',
            'https://lh3.googleusercontent.com/p/AF1QipNqJ4M_C4kHyqD4ydD2R2T_u1G3xV8k3zT2r5Uw=s1360-w1360-h1020'
        ],
        specialMenu: [
            'Kepiting Saus Padang',
            'Kepiting Saus Tiram',
            'Udang Goreng Mentega',
            'Cumi Goreng Tepung'
        ],
        mapEmbed: 'https://maps.google.com/maps?q=Restoran%20Kepiting%20Dandito%20Balikpapan&t=&z=15&ie=UTF8&iwloc=&output=embed'
    },
    {
        id: 3,
        name: 'Kopi Hitam Manis',
        category: 'Coffee & Chill',
        price: 'Rp 15.000 - 45.000',
        description: 'Kedai kopi specialty dengan suasana nyaman untuk bersantai. Menyajikan berbagai varian kopi lokal dan internasional dengan biji pilihan berkualitas tinggi.',
        location: 'Jl. Jenderal Sudirman No 27A, Markoni, Balikpapan Kota (Nest Family Reflexology and Spa)',
        hours: '09:00 - 22:00',
        phone: '-',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaKzS-k6L1p2tNSCo0rL5BlIRPGGYC6nSILQ&s',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaKzS-k6L1p2tNSCo0rL5BlIRPGGYC6nSILQ&s',
            'https://lh3.googleusercontent.com/p/AF1QipM6RJ3Y2T4P5pW2qT3RlK2mN8oP3w5K7hJ9lQ8x=s1360-w1360-h1020',
            'https://lh3.googleusercontent.com/p/AF1QipN7S4K2mT5R6pX3wU4SnL3oQ9rT2x6K8iL0mS9y=s1360-w1360-h1020'
        ],
        specialMenu: [
            'Es Kopi Susu',
            'Kopi Hitam Tubruk',
            'Es Kopi Cincau',
            'Americano'
        ],
        mapEmbed: 'https://maps.google.com/maps?q=Kopi%20Hitam%20Manis%20Balikpapan&t=&z=15&ie=UTF8&iwloc=&output=embed'
    },
    {
        id: 4,
        name: 'Rumah Makan Torani MT Haryono',
        category: 'Family Spot',
        price: 'Rp 25.000 - 150.000',
        description: 'Rumah makan keluarga dengan masakan khas Indonesia yang lezat. Terkenal dengan bandeng bakar tanpa duri dan berbagai menu nusantara autentik. Tempat yang nyaman untuk makan bersama keluarga.',
        location: 'Jl. MT Haryono RT 30 No 10, Damai, Kec. Balikpapan Kota, Kota Balikpapan, Kalimantan Timur 76114 (Sebelah RS Siloam)',
        hours: '10:00 - 23:00',
        phone: '0811-5495-553',
        image: 'https://asset.tribunnews.com/xFn7rmjFYYQ0Wy0z24RQuAmSntQ=/1200x800/filters:quality(30):format(webp):focal(0.5x0.5:0.5x0.5)/kaltim/foto/bank/originals/20251031-RM-Torani.jpg',
        gallery: [
            'https://asset.tribunnews.com/xFn7rmjFYYQ0Wy0z24RQuAmSntQ=/1200x800/filters:quality(30):format(webp):focal(0.5x0.5:0.5x0.5)/kaltim/foto/bank/originals/20251031-RM-Torani.jpg',
            'https://rmtorani.com/wp-content/uploads/2022/11/IMG_4541-scaled.jpeg',
            'https://rmtorani.com/wp-content/uploads/2022/11/64ecfeaa-3f6f-4f74-89f3-651fe9dbb89a.jpeg'
        ],
        specialMenu: [
            'Ayam Bakar Torani',
            'Ikan Bakar Bumbu Kecap',
            'Nasi Campur Torani',
            'Sop Iga Sapi'
        ],
        mapEmbed: 'https://maps.google.com/maps?q=Rumah%20Makan%20Torani%20MT%20Haryono%20Balikpapan&t=&z=15&ie=UTF8&iwloc=&output=embed'
    },
    {
        id: 5,
        name: 'Kanas Kitchen',
        category: 'Makanan Ringan',
        price: 'Rp 5.000 - 35.000',
        description: 'Aneka cemilan dan makanan ringan kekinian. Dari gorengan crispy hingga dimsum fresh, cocok untuk ngemil santai bersama teman atau keluarga.',
        location: 'Jl. Tamansari Bukit Mutiara No.1, Gn. Samarinda, Kec. Balikpapan Utara, Kota Balikpapan, Kalimantan Timur 76114',
        hours: '07:00 - 21:00',
        phone: '-',
        image: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSytltIu5EQAf_HJAc058Eg-WCLvBgfRsZ79buFE94uRZsDF3GvzteqwZDu3zOPP0DKWvEUhsQewQs7Wcjx_0c2GfuLu0L77UoTw8lkBELj8Kg1xcgucM8aTvmnfOWsiC4ccEtKBbdBU_bLC=s1360-w1360-h1020-rw',
        gallery: [
            'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSytltIu5EQAf_HJAc058Eg-WCLvBgfRsZ79buFE94uRZsDF3GvzteqwZDu3zOPP0DKWvEUhsQewQs7Wcjx_0c2GfuLu0L77UoTw8lkBELj8Kg1xcgucM8aTvmnfOWsiC4ccEtKBbdBU_bLC=s1360-w1360-h1020-rw',
            'https://lh3.googleusercontent.com/p/AF1QipP0V7N5pW8S9tA6zY7XqO6rT2uW5A9N1lO3pV2B=s1360-w1360-h1020',
            'https://lh3.googleusercontent.com/p/AF1QipQ1W8O6qX9T0uB7zA8YrP7sU3vX6B0O2mP4qW3C=s1360-w1360-h1020'
        ],
        specialMenu: [
            'Dimsum Aneka Rasa',
            'Pisang Goreng Crispy',
            'Tahu Crispy',
            'Cireng Bumbu Rujak'
        ],
        mapEmbed: 'https://maps.google.com/maps?q=Kanas%20Kitchen%20Balikpapan&t=&z=15&ie=UTF8&iwloc=&output=embed'
    },
    {
        id: 6,
        name: 'Bee Fit Healthy Food',
        category: 'Makanan Sehat',
        price: 'Rp 35.000 - 85.000',
        description: 'Restoran dan catering makanan sehat dengan menu salad segar, smoothie bowl, dan berbagai pilihan makanan rendah kalori. Cocok untuk yang menjalani gaya hidup sehat.',
        location: 'Cluster Little China, Blok AB3 No 7, Damai, Balikpapan Baru',
        hours: '08:00 - 20:00',
        phone: '-',
        image: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxixeP2l_mhdm0b4uEB6ljmoTYMqrz69PfqNfyHRW4fCZIpOmXnGGb3_za-PS3Dtei2gD7SQiDJIKnIjFs2cJPBv72Bxz_j7dcN9_CA8-Ztno9o-Qy8vZc36vgaGvc95kF68Y6H=s1360-w1360-h1020-rw',
        gallery: [
            'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxixeP2l_mhdm0b4uEB6ljmoTYMqrz69PfqNfyHRW4fCZIpOmXnGGb3_za-PS3Dtei2gD7SQiDJIKnIjFs2cJPBv72Bxz_j7dcN9_CA8-Ztno9o-Qy8vZc36vgaGvc95kF68Y6H=s1360-w1360-h1020-rw',
            'https://lh3.googleusercontent.com/p/AF1QipR2X9P7rY0U1vC8AB9ZsQ8tV4wY7C1P3nQ5rX4D=s1360-w1360-h1020',
            'https://lh3.googleusercontent.com/p/AF1QipS3Y0Q8sZ1V2wD9BC0AtR9uW5xZ8D2Q4oR6sY5E=s1360-w1360-h1020'
        ],
        specialMenu: [
            'Salad Bowl',
            'Smoothie Bowl Acai',
            'Grilled Chicken Salad',
            'Overnight Oats'
        ],
        mapEmbed: 'https://maps.google.com/maps?q=Bee%20Fit%20Healthy%20Food%20Balikpapan&t=&z=15&ie=UTF8&iwloc=&output=embed'
    }
]

// Helper function untuk mendapatkan restoran berdasarkan ID
export const getRestaurantById = (id) => {
    return restaurants.find(r => r.id === parseInt(id))
}

// Helper function untuk mendapatkan restoran berdasarkan kategori
export const getRestaurantsByCategory = (category) => {
    if (category === 'Semua Resto') return restaurants
    return restaurants.filter(r => r.category === category)
}
