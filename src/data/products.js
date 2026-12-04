export const products = [
  // ROBUSTA
  { slug:"robusta-sidikalang", name:"Robusta Sidikalang", cat:"robusta", taste:"pahit",
    origin:"Sidikalang, Sumatra Utara", roast:"Dark roast", bestseller:true,
    notes:["pahit pekat","dark roast"], intensity:{pahit:95,asam:5,body:90},
    brew:["Kopi susu","Tubruk","Vietnam drip"], grind:"Halus",
    prices:{100:28000,250:69000,500:120000,1000:200000},
    desc:"Robusta paling pahit di Kopi Bing dan jadi favorit nomor satu. Dark roast yang oily, pahitnya tebal dan nendang. Pas banget buat kopi susu atau tubruk yang berkarakter. Buat yang emang cari pahit maksimal.",
    // Deskripsi panjang 2 paragraf (rasa, lalu daerah). Semua kopi sejak 4 Des 2026. `desc` tetap untuk meta/SEO.
    deskripsi:[
      "Ini robusta paling pahit di Kopi Bing dan favorit nomor satu pembeli. Kami sangrai dark roast sampai bijinya mengilap berminyak, jadi begitu diseduh aromanya langsung naik, pekat dan wangi. Pahitnya tebal tapi nyaris tanpa asam, body-nya berat, dan ada rasa gurih yang tertinggal di akhir. Dicampur susu, kental manis, atau es, pahitnya tetap tembus. Diminum hitam tanpa gula juga enak, dan banyak pembeli memakainya untuk cold brew.",
      "Sidikalang adalah ibu kota Kabupaten Dairi di dataran tinggi Sumatra Utara, tidak jauh dari tepi barat Danau Toba. Di ketinggian sekitar seribu meter dengan udara sejuk dan tanah subur, kopi sudah ditanam sejak masa kolonial Belanda dan sampai sekarang kebun kopi petani masih jadi pemandangan biasa di kampung-kampung Dairi. Saking lekatnya, di banyak warung kopi Sumatra kata \"Sidikalang\" sudah sama artinya dengan robusta yang pahit dan kuat, yang diseduh tubruk sambil ngobrol sampai gelasnya tinggal ampas."
    ] },
  { slug:"robusta-java-perfecto", name:"Robusta Java Perfecto", cat:"robusta", taste:"pahit",
    origin:"Jawa", roast:"Dark roast", bestseller:false,
    notes:["pahit pekat","dark roast"], intensity:{pahit:85,asam:5,body:85},
    brew:["Vietnam drip","Tubruk","Kopi susu"], grind:"Halus",
    prices:{100:30000,250:72000,500:120000,1000:200000},
    desc:"Robusta dark roast dari Jawa. Pahitnya kuat tapi sedikit lebih lembut dari Sidikalang. Mantap buat Vietnam drip dan kopi susu yang mau strong.",
    deskripsi:[
      "Robusta dark roast yang pahitnya kuat, satu tingkat di bawah Sidikalang. Bijinya kami sangrai gelap, jadi aromanya pekat begitu bubuknya kena air panas. Pahitnya tebal tapi ujungnya sedikit lebih lembut, asamnya hampir tidak terasa, dan body-nya penuh. Paling pas diseduh Vietnam drip lalu dicampur susu kental manis, atau dibuat kopi susu yang mau tetap strong. Banyak pembeli juga menyebut enak dicampur creamer.",
      "Jawa adalah salah satu tempat kopi pertama kali ditanam besar-besaran di luar Arab dan Afrika. Belanda membawa bibitnya ke Jawa di akhir abad ke-17, dan kopinya kemudian begitu terkenal di Eropa sampai kata \"java\" dipakai sebagai sebutan untuk secangkir kopi. Robusta sendiri baru masuk ke Jawa di awal 1900-an, setelah wabah karat daun merusak banyak kebun arabika. Robusta yang lebih tahan penyakit lalu menyebar ke kebun-kebun dataran rendah dan menengah, dan sampai sekarang jadi kopi sehari-hari orang Jawa."
    ] },
  { slug:"robusta-lampung", name:"Robusta Lampung", cat:"robusta", taste:"pahit",
    origin:"Lampung", roast:"Medium dark", bestseller:false,
    notes:["pahit pas","coklat"], intensity:{pahit:60,asam:5,body:60},
    brew:["Tubruk","Kopi susu"], grind:"Halus",
    prices:{100:30000,250:69000,500:120000,1000:200000},
    desc:"Pahitnya pas, nggak terlalu berat, jadi gampang dinikmati. Pilihan aman buat yang baru pindah dari kopi sasetan, atau yang mau kopi susu strong tanpa terlalu pahit.",
    deskripsi:[
      "Pahitnya pas, tidak terlalu berat, jadi gampang dinikmati siapa saja. Kami sangrai medium dark, cukup gelap untuk memunculkan rasa cokelat tapi tidak sampai gosong. Asamnya hampir tidak ada, body-nya sedang, dan aromanya harum sejak diseduh. Ini pilihan aman buat yang baru pindah dari kopi sachet, atau yang mau kopi susu strong tanpa pahit berlebihan. Diseduh tubruk dengan sedikit gula juga enak.",
      "Lampung adalah penghasil robusta terbesar di Indonesia. Kebun kopinya tersebar di dataran tinggi sepanjang Bukit Barisan, terutama di Lampung Barat dan Tanggamus, dan sebagian besar dikelola petani kecil yang sudah turun-temurun menanam kopi. Dari pelabuhan Lampung, biji robusta dikirim ke banyak daerah di Indonesia dan ke luar negeri. Karena itu, tanpa banyak orang sadari, kopi bubuk yang diminum sehari-hari di banyak rumah dan warung sering berasal dari kebun-kebun Lampung."
    ] },
  { slug:"robusta-temanggung", name:"Robusta Temanggung", cat:"robusta", taste:"pahit",
    origin:"Temanggung, Jawa Tengah", roast:"Medium", bestseller:false,
    notes:["pahit sedang","dark choco"], intensity:{pahit:55,asam:5,body:80},
    brew:["Kopi susu","Tubruk"], grind:"Halus",
    prices:{100:30000,250:69000,500:120000,1000:200000},
    desc:"Robusta dari Temanggung yang diroasting medium. Pahitnya sedang, nggak berlebihan, tapi body-nya bold dan tebal, ada rasa coklat pekat dengan sedikit manis. Pas buat yang mau kopi nggak terlalu pahit tapi tetap berasa mantap, enak banget di kopi susu atau tubruk.",
    deskripsi:[
      "Robusta yang kami sangrai medium, jadi pahitnya sedang dan tidak berlebihan. Yang menonjol justru body-nya: tebal, bold, dengan rasa cokelat pekat dan sedikit manis di ujung. Asamnya hampir tidak terasa. Cocok buat yang mau kopi tidak terlalu pahit tapi tetap berasa mantap. Enak sekali dibuat kopi susu atau tubruk, dan menurut beberapa pembeli tetap enak diminum tanpa gula.",
      "Temanggung di Jawa Tengah diapit dua gunung, Sindoro dan Sumbing. Daerah ini lama dikenal sebagai penghasil tembakau, tapi lereng-lerengnya juga ditanami kopi: arabika di bagian atas, robusta di ketinggian menengah. Tanah vulkanik dari kedua gunung itu membuat kebun kopinya subur. Banyak petani Temanggung menanam kopi berdampingan dengan tembakau dan sayuran, sehingga kopi menjadi bagian dari pertanian keluarga di desa-desa lereng gunung."
    ] },
  { slug:"robusta-gayo", name:"Robusta Gayo", cat:"robusta", taste:"pahit",
    origin:"Gayo, Aceh", roast:"Medium dark", bestseller:true,
    notes:["pahit sedang","nggak asem"], intensity:{pahit:55,asam:5,body:55},
    brew:["Ngopi harian","Tubruk"], grind:"Halus",
    prices:{100:30000,250:69000,500:120000,1000:200000},
    desc:"Pahitnya sedang dan sama sekali nggak asem, tapi kafeinnya tetap tinggi. Enak diminum harian tanpa gula. Favorit nomor dua di Kopi Bing.",
    deskripsi:[
      "Favorit nomor dua di Kopi Bing. Pahitnya sedang dan sama sekali tidak asam, tapi kafeinnya tetap tinggi seperti robusta pada umumnya. Kami sangrai medium dark, jadi aromanya harum dan rasanya bulat, tidak tajam. Enak diminum harian tanpa gula, dan tetap mantap kalau dibuat kopi susu. Buat yang pernah kembung atau perih minum kopi asam, robusta ini biasanya lebih bersahabat.",
      "Dataran tinggi Gayo di Aceh Tengah dan Bener Meriah, di sekitar Danau Laut Tawar, terkenal sebagai salah satu daerah kopi terbesar di Indonesia. Nama Gayo memang paling sering dikaitkan dengan arabika yang tumbuh di bagian tertinggi. Di ketinggian yang sedikit lebih rendah, petani Gayo juga menanam robusta. Kopi di sana bukan sekadar komoditas: hampir setiap keluarga punya kebun, dan musim panen menentukan ritme hidup kampung."
    ] },
  { slug:"robusta-toraja", name:"Robusta Toraja", cat:"robusta", taste:"pahit",
    origin:"Toraja, Sulawesi Selatan", roast:"Medium", bestseller:false,
    notes:["pahit sedang","hemat"], intensity:{pahit:60,asam:5,body:55},
    brew:["Kopi susu","Tubruk"], grind:"Halus",
    prices:{100:27000,250:62000,500:108000,1000:175000},
    desc:"Pilihan robusta paling hemat. Pahitnya mirip Lampung, cocok buat yang cari harga lebih ramah tanpa kehilangan karakter robusta.",
    deskripsi:[
      "Pilihan robusta paling hemat di Kopi Bing. Kami sangrai medium, jadi pahitnya sedang, mirip Robusta Lampung, dengan body yang cukup dan aroma yang harum. Asamnya hampir tidak ada. Harganya lebih ramah tapi karakter robustanya tetap terasa, jadi pas untuk stok kopi harian di rumah atau di warung. Bisa diseduh tubruk, dibuat kopi susu, atau dicampur gula aren.",
      "Toraja di pegunungan Sulawesi Selatan terkenal dengan rumah adat tongkonan dan tradisinya yang kuat. Kopinya juga punya nama panjang: sejak masa kolonial, kopi dari Toraja sudah diperdagangkan sampai keluar negeri. Nama Toraja paling sering melekat pada arabika dari lereng-lereng tinggi. Di ketinggian yang lebih rendah, petani menanam robusta, yang lebih tahan cuaca dan jadi kopi sehari-hari warga di kampung-kampung Toraja."
    ] },
  { slug:"robusta-lanang", name:"Robusta Lanang", cat:"robusta", taste:"pahit",
    origin:"Temanggung, Jawa Tengah", roast:"Medium dark", bestseller:false,
    notes:["pahit sedang","peaberry"], intensity:{pahit:55,asam:5,body:60},
    brew:["Kopi susu","Tubruk"], grind:"Halus",
    prices:{100:34000,250:79000,500:135000,1000:230000},
    desc:"Robusta lanang atau peaberry dari Temanggung. Biji lanang itu biji tunggal yang bentuknya bulat, dianggap lebih padat. Pahitnya sedang, seperti Robusta Gayo.",
    deskripsi:[
      "Robusta lanang atau peaberry dari Temanggung. Biji lanang adalah biji tunggal yang bentuknya bulat, bukan sepasang biji pipih seperti biasa. Bentuknya yang bulat membuat panas lebih merata saat disangrai. Kami sangrai medium dark, dan hasilnya pahitnya sedang seperti Robusta Gayo, dengan body cukup dan sedikit rasa manis. Beberapa pembeli bilang kopinya tidak bikin kembung.",
      "Dalam satu buah kopi biasanya ada dua biji yang saling berhadapan. Sesekali, hanya satu biji yang tumbuh dan bentuknya jadi bulat penuh. Itulah biji lanang, dan jumlahnya hanya sebagian kecil dari panen, sehingga harus dipilah satu per satu dari biji biasa. Biji lanang ini berasal dari lereng Sindoro-Sumbing di Temanggung, Jawa Tengah, daerah yang tanah vulkaniknya subur dan sudah lama ditanami kopi oleh petani setempat."
    ] },
  // ARABIKA
  { slug:"arabika-aceh-gayo", name:"Arabika Aceh Gayo", cat:"arabika", taste:"asem",
    origin:"Gayo, Aceh", roast:"Medium", bestseller:true,
    notes:["asam bright","fruity"], intensity:{pahit:25,asam:70,body:50},
    brew:["V60","Manual brew"], grind:"Medium",
    prices:{100:44000,250:103000,500:185000,1000:330000},
    desc:"Arabika andalan Kopi Bing. Asamnya bright dan ada karakter fruity, bersih dan gampang disuka. Paling enak diseduh V60 atau manual brew, cocok juga buat yang baru mulai suka arabika.",
    deskripsi:[
      "Arabika andalan Kopi Bing. Kami sangrai medium supaya rasa aslinya tetap muncul: asamnya bright dan segar, ada karakter fruity, dan rasanya bersih di mulut. Pahitnya ringan dan body-nya sedang. Paling enak diseduh V60 atau manual brew lain, tapi tetap nikmat ditubruk. Cocok untuk yang baru mulai suka arabika, karena asamnya enak tanpa terasa tajam.",
      "Dataran tinggi Gayo di Aceh Tengah dan Bener Meriah, sekitar Takengon dan Danau Laut Tawar, adalah salah satu daerah arabika terbesar di Asia. Kebunnya berada di ketinggian sekitar 1.200 sampai 1.600 meter, dan biasanya ditanam di bawah pohon pelindung. Sejak 2010, Kopi Arabika Gayo sudah terdaftar sebagai Indikasi Geografis, artinya namanya dilindungi dan terikat pada daerah asalnya. Bagi orang Gayo, kopi adalah mata pencaharian utama yang diwariskan turun-temurun."
    ] },
  { slug:"arabika-gayo-wine", name:"Arabika Gayo Wine", cat:"arabika", taste:"asem",
    origin:"Gayo, Aceh", roast:"Medium", bestseller:false, special:true,
    notes:["asam tinggi","fermented","winey"], intensity:{pahit:20,asam:90,body:55},
    brew:["Cold brew","V60","Aeropress"], grind:"Medium",
    prices:{100:54000,250:128000,500:235000,1000:420000},
    desc:"Ini arabika paling special di Kopi Bing. Namanya wine bukan karena ada alkoholnya, tapi dari cara prosesnya yang lewat fermentasi khusus. Hasilnya, asamnya tinggi dan ada rasa fermentasi yang khas, beda dari arabika biasa. Aman diminum, halal. Wine cuma istilah prosesnya aja.",
    deskripsi:[
      "Arabika paling spesial di Kopi Bing. Asamnya tinggi dan ada rasa fermentasi yang khas, mengingatkan pada buah matang, sehingga terasa beda dari arabika biasa. Body-nya sedang dan pahitnya ringan. Paling pas diseduh V60 atau manual brew lain, dinikmati hitam tanpa gula supaya rasanya keluar semua. Namanya wine bukan karena ada alkohol. Kopi ini aman dan halal.",
      "Kopinya berasal dari dataran tinggi Gayo, Aceh, daerah arabika yang sudah dikenal dunia. Yang membuatnya beda adalah prosesnya. Buah kopi tidak langsung dikupas dan dicuci, tapi dibiarkan berfermentasi lebih lama sebelum dikeringkan. Selama itu, gula dari daging buah meresap ke biji dan memunculkan rasa yang oleh penikmat kopi disebut winey. Prosesnya butuh waktu dan pengawasan yang ketat, karena fermentasi yang kebablasan bisa merusak rasa."
    ] },
  { slug:"arabika-ijen-geisha", name:"Arabika Ijen Natural", cat:"arabika", taste:"asem",
    origin:"Ijen, Jawa Timur", roast:"Light to medium", bestseller:false,
    notes:["asam tinggi","fruity","natural"], intensity:{pahit:20,asam:85,body:50},
    brew:["V60","Manual brew"], grind:"Medium",
    prices:{100:50000,250:120000,500:225000,1000:385000},
    desc:"Proses natural dengan asam yang tinggi dan karakter fruity yang kentara. Buat yang suka arabika dengan asam nendang di manual brew.",
    deskripsi:[
      "Arabika proses natural dengan asam tinggi dan karakter fruity yang kentara. Kami sangrai light to medium supaya rasa buahnya tidak tertutup. Begitu diseduh, aromanya manis seperti buah, asamnya segar dan nendang, dan body-nya sedang. Paling cocok untuk manual brew seperti V60, dinikmati hitam tanpa gula. Ini untuk yang sudah suka arabika dan mau rasa buah yang lebih berani.",
      "Dataran tinggi Ijen di Jawa Timur, di perbatasan Bondowoso dan Banyuwangi, terkenal dengan kawah birunya. Lereng-lerengnya sudah ditanami kopi sejak masa Belanda, dan beberapa perkebunan tua di sana masih bekerja sampai sekarang. Kopi ini diproses natural: buahnya dijemur utuh bersama kulit dan dagingnya sampai kering, baru kemudian dikupas. Cara lama inilah yang membuat rasa buahnya terserap ke dalam biji."
    ] },
  { slug:"arabika-yellow-caturra", name:"Arabika Yellow Caturra", cat:"arabika", taste:"asem",
    origin:"Indonesia", roast:"Medium", bestseller:false,
    notes:["asam cukup tinggi","fruity"], intensity:{pahit:25,asam:75,body:50},
    brew:["V60","Manual brew"], grind:"Medium",
    prices:{100:50000,250:120000,500:225000,1000:385000},
    desc:"Varietas Yellow Caturra dengan asam yang cukup tinggi dan karakter fruity. Buat penikmat arabika yang cari profil buah.",
    deskripsi:[
      "Arabika dengan asam cukup tinggi dan karakter fruity. Kami sangrai medium, jadi rasa buahnya tetap terasa tanpa membuat kopinya tipis. Asamnya segar, pahitnya ringan, dan body-nya sedang. Enak diseduh V60 atau manual brew lain, dan cocok untuk penikmat arabika yang mencari profil buah. Ada pembeli yang sudah berkali-kali repeat order kopi ini.",
      "Yellow Caturra adalah nama varietas, bukan nama daerah. Caturra berasal dari mutasi alami varietas Bourbon yang ditemukan di Brasil. Pohonnya pendek, sehingga bisa ditanam lebih rapat dan lebih mudah dipanen. Pada Yellow Caturra, buahnya berwarna kuning saat matang, bukan merah. Penikmat kopi mencarinya karena rasa buahnya yang khas."
    ] },
  { slug:"arabika-gn-halu", name:"Arabika Gn. Halu", cat:"arabika", taste:"asem",
    origin:"Gunung Halu, Jawa Barat", roast:"Medium", bestseller:true,
    notes:["asam fruity","ada manisnya","natural"], intensity:{pahit:20,asam:70,body:55},
    brew:["V60","Cold brew"], grind:"Medium",
    prices:{100:50000,250:120000,500:225000,1000:385000},
    desc:"Arabika paling laris di TikTok. Proses natural, asamnya fruity dan ada sensasi manisnya, jadi enak dan gampang disuka bahkan buat yang baru nyoba arabika. Rekomendasi pertama buat V60.",
    deskripsi:[
      "Arabika paling laris di TikTok. Prosesnya natural, jadi asamnya fruity dan ada sensasi manis yang membuatnya gampang disuka, bahkan oleh yang baru pertama kali mencoba arabika. Asamnya ringan, tidak menusuk, dan beberapa pembeli menangkap aroma pisang. Body-nya sedang dengan pahit yang tipis. Ini rekomendasi pertama kami untuk V60.",
      "Gunung Halu ada di Kabupaten Bandung Barat, Jawa Barat. Daerah ini termasuk Priangan, wilayah yang di masa kolonial menjadi pusat kebun kopi di Jawa Barat dan melahirkan nama Java Preanger. Kebun kopi di Gunung Halu tumbuh di ketinggian dengan udara sejuk, dan banyak dikelola petani bersama kelompok tani setempat."
    ] },
  { slug:"arabika-gn-puntang", name:"Arabika Gn. Puntang", cat:"arabika", taste:"asem",
    origin:"Gunung Puntang, Jawa Barat", roast:"Medium", bestseller:false,
    notes:["asam bright","bersih","fullwash"], intensity:{pahit:25,asam:70,body:50},
    brew:["V60","Manual brew"], grind:"Medium",
    prices:{100:47000,250:113000,500:210000,1000:365000},
    desc:"Proses fullwash dengan asam yang bright dan bersih. Cocok buat manual brew yang mau rasa jernih.",
    deskripsi:[
      "Arabika proses fullwash dengan asam bright dan rasa yang bersih. Kami sangrai medium, jadi rasanya jernih, asamnya segar, dan pahitnya ringan. Body-nya sedang dan tidak berat di mulut. Cocok untuk manual brew yang mau rasa jernih, dan beberapa pembeli bilang pahit dan asamnya seimbang. Enak dinikmati hitam pagi hari.",
      "Gunung Puntang ada di Kabupaten Bandung, Jawa Barat, di kawasan pegunungan Malabar. Daerah ini juga dikenal dengan reruntuhan Stasiun Radio Malabar peninggalan Belanda dari awal abad ke-20. Kopinya diproses fullwash: kulit dan daging buah dikupas, lalu biji dicuci bersih sebelum dijemur. Proses ini membuat rasa kopi lebih jernih dan mencerminkan karakter asli dari kebunnya."
    ] },
  { slug:"arabika-papua-wamena", name:"Arabika Papua Wamena", cat:"arabika", taste:"asem",
    origin:"Wamena, Papua", roast:"Medium", bestseller:false,
    notes:["asam sedang"], intensity:{pahit:25,asam:55,body:50},
    brew:["V60","Manual brew"], grind:"Medium",
    prices:{100:44000,250:103000,500:185000,1000:330000},
    desc:"Arabika dari Wamena, Papua dengan asam yang sedang. Pilihan pas buat yang mau arabika seimbang, nggak terlalu asam.",
    deskripsi:[
      "Arabika dengan asam sedang, pilihan pas buat yang mau arabika seimbang dan tidak terlalu asam. Kami sangrai medium, sehingga rasanya bulat, pahitnya ringan, dan body-nya sedang. Aromanya harum dan rasanya mudah dinikmati, baik diseduh V60 maupun tubruk. Cocok sebagai arabika pertama untuk yang terbiasa minum robusta.",
      "Wamena berada di Lembah Baliem, di pegunungan tengah Papua, pada ketinggian sekitar 1.600 meter. Lembah ini terpencil dan dikelilingi pegunungan tinggi, sehingga banyak barang didatangkan lewat udara. Kopi di sini banyak ditanam oleh petani kecil di pekarangan dan kebun keluarga dengan cara yang sederhana. Dari lembah yang sulit dijangkau inilah kopi Wamena sampai ke cangkir Anda."
    ] },
  { slug:"arabika-toraja", name:"Arabika Toraja", cat:"arabika", taste:"asem",
    origin:"Toraja, Sulawesi Selatan", roast:"Medium", bestseller:false,
    notes:["asam sedang","hemat"], intensity:{pahit:25,asam:55,body:50},
    brew:["V60","Manual brew"], grind:"Medium",
    prices:{100:37000,250:87000,500:165000,1000:270000},
    desc:"Arabika Toraja dengan asam yang sedang dan harga paling ramah di kelas arabika. Cocok buat yang mau coba arabika tanpa mahal.",
    deskripsi:[
      "Arabika dengan asam sedang dan harga paling ramah di kelas arabika Kopi Bing. Kami sangrai medium, jadi rasanya seimbang, tidak terlalu pahit, dan ada aftertaste yang bersih. Body-nya sedang dan aromanya harum. Enak dinikmati pagi maupun sore, diseduh V60 atau tubruk. Cocok untuk yang mau coba arabika tanpa harus mahal.",
      "Toraja di pegunungan Sulawesi Selatan adalah salah satu daerah kopi tertua dan paling terkenal di Indonesia. Sejak masa kolonial, kopinya sudah diperdagangkan ke luar negeri, dan sampai sekarang nama Toraja masih dihargai oleh penikmat kopi di banyak negara. Arabika tumbuh di lereng-lereng tinggi di sekitar kampung dengan rumah adat tongkonan, banyak dikelola petani kecil yang menanam kopi di kebun keluarga."
    ] },
  // BLEND
  { slug:"espresso-bold-blend", name:"Espresso Bold Blend", cat:"blend", taste:"pahit",
    origin:"70% robusta, 30% arabika", roast:"Blend", bestseller:true,
    notes:["bold","dominan pahit"], intensity:{pahit:80,asam:30,body:80},
    brew:["Kopi susu aren","Americano","Espresso"], grind:"Halus",
    prices:{100:30000,250:65000,500:125000,1000:210000},
    desc:"Racikan andalan buat kopi susu. 70% robusta bikin rasanya bold dan nendang, jadi nggak kalah sama susu dan gula aren. Buat americano, pahitnya dominan dengan sedikit asam. Enak juga buat espresso.",
    deskripsi:[
      "Racikan andalan untuk kopi susu. Komposisinya 70% robusta dan 30% arabika. Robustanya membuat rasa bold dan nendang, jadi tidak kalah oleh susu dan gula aren. Arabikanya menambah sedikit asam dan aroma, supaya kopinya tidak datar. Untuk americano, pahitnya dominan dengan sedikit asam. Enak juga untuk espresso, dan ada pembeli yang mencobanya di V60.",
      "Kenapa diracik, bukan satu jenis saja? Robusta memberi pahit, body tebal, dan crema yang bagus. Arabika memberi aroma dan sedikit rasa buah. Dengan perbandingan 70:30, kami mencari titik di mana kopi tetap kuat saat bertemu susu, tapi masih punya aroma yang wangi. Racikan seperti ini yang banyak dipakai kedai kopi untuk es kopi susu, dan sekarang bisa Anda buat sendiri di rumah."
    ] },
  { slug:"arabusta-blend-50-50", name:"Arabusta Blend 50:50", cat:"blend", taste:"seimbang",
    origin:"50% arabika, 50% robusta", roast:"Blend", bestseller:false,
    notes:["seimbang","balanced"], intensity:{pahit:55,asam:55,body:65},
    brew:["Kopi susu","Americano"], grind:"Halus",
    prices:{100:32000,250:70000,500:130000,1000:220000},
    desc:"Racikan seimbang, 50:50 arabika dan robusta. Nggak terlalu pahit, nggak terlalu asam. Buat yang mau kopi susu atau americano yang balanced, nggak berat sebelah ke pahit atau asam.",
    deskripsi:[
      "Racikan seimbang dengan perbandingan 50:50 antara arabika dan robusta. Tidak terlalu pahit, tidak terlalu asam. Body-nya cukup tebal, dan rasanya terasa segar di mulut. Cocok untuk kopi susu atau americano yang balanced, tidak berat sebelah ke pahit atau asam. Beberapa pembeli bilang kopinya aman di lambung.",
      "Racikan ini dibuat untuk yang bingung memilih antara robusta dan arabika. Robusta memberi pahit dan body yang tebal. Arabika memberi asam yang segar dan aroma yang lebih wangi. Dengan porsi sama banyak, keduanya saling menutupi kekurangan: pahitnya tidak menusuk, asamnya tidak tajam. Hasilnya kopi yang enak diminum setiap hari, dan cocok untuk berbagai cara seduh."
    ] },
  { slug:"premium-blend-a70", name:"Premium Blend A70", cat:"blend", taste:"seimbang",
    origin:"70% arabika, 30% robusta", roast:"Blend", bestseller:false,
    notes:["soft","dominan asam"], intensity:{pahit:40,asam:65,body:55},
    brew:["Kopi susu soft","Americano"], grind:"Halus",
    prices:{100:34000,250:75000,500:135000,1000:245000},
    desc:"Racikan dengan 70% arabika, jadi lebih soft dan asamnya dominan. Buat kopi susu yang nggak terlalu pahit, atau americano yang lebih ada asamnya.",
    deskripsi:[
      "Racikan dengan 70% arabika dan 30% robusta, jadi rasanya lebih soft dan asamnya dominan. Pahitnya ringan, body-nya sedang, dan aromanya harum. Cocok untuk kopi susu yang tidak terlalu pahit, atau americano yang lebih terasa asamnya. Pembeli yang mencobanya bilang campuran arabika dan robustanya pas.",
      "Racikan ini kebalikan dari Espresso Bold Blend. Karena arabikanya lebih banyak, yang menonjol adalah aroma dan asam yang segar. Robusta 30% ditambahkan supaya kopi tetap punya body dan tidak terlalu tipis saat bertemu susu. Racikan seperti ini cocok untuk yang suka karakter arabika tapi tetap mau kopi susu yang terasa kopinya."
    ] },
];

export const categories = [
  { id:"all", label:"Semua" },
  { id:"robusta", label:"Robusta (pahit)" },
  { id:"arabika", label:"Arabika (asem)" },
  { id:"blend", label:"Blend (seimbang)" },
];
