// Pocket: Indonesian translation layer + theme. English is the source; when the
// language is "id", every text node and label is translated as it appears.
(function(){
var LANG="en",THEME="auto";
try{LANG=localStorage.getItem("pk_lang")||"en";THEME=localStorage.getItem("pk_theme")||"auto"}catch(e){}
var R=document.documentElement;
if(THEME==="light"||THEME==="dark")R.setAttribute("data-theme",THEME);
window.PK_LANG=LANG;window.PK_THEME=THEME;
window.pkSetLang=function(l){try{localStorage.setItem("pk_lang",l)}catch(e){}location.reload()};
var SKIN="classic";try{SKIN=localStorage.getItem("pk_skin")||"classic"}catch(e){}
var BARS={classic:["#ffffff","#0e1d3f"],cream:["#fffaf0","#1c1b18"],ocean:["#e8f4f8","#0b1519"],sakura:["#fdf0f3","#1a1013"],bubble:["#fff4fa","#1d1420"],coin:["#fff6e6","#1e160f"],sticker:["#7fd3ff","#0e2a3d"],kitty:["#241b4a","#241b4a"]};var PALS={ocean:1,sakura:1,bubble:1,coin:1,sticker:1,kitty:1};var OLDSK={cozy:"coin",candy:"bubble",matcha:"bubble",lavender:"kitty"};if(OLDSK[SKIN]){SKIN=OLDSK[SKIN];try{localStorage.setItem("pk_skin",SKIN)}catch(e){}}
function skinFonts(){if(SKIN==="classic")return;var X={coin:"&family=Baloo+2:wght@500;700",sticker:"&family=Patrick+Hand",kitty:"&family=Mochiy+Pop+One"},id="skinfont_"+SKIN;if(document.getElementById(id))return;var l=document.createElement("link");l.id=id;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800"+(X[SKIN]||"")+"&display=swap";document.head.appendChild(l)}
var FONT="default";try{FONT=localStorage.getItem("pk_font")||"default"}catch(e){}
var FONTS={comic:"Comic+Neue:wght@400;700",times:"Tinos:wght@400;700",poppins:"Poppins:wght@400;600;700",quicksand:"Quicksand:wght@400;600;700",hand:"Patrick+Hand",lora:"Lora:wght@400;600;700",mono:"Courier+Prime:wght@400;700"};
function applyFont(f){FONT=FONTS[f]?f:"default";window.PK_FONT=FONT;if(FONT==="default"){R.removeAttribute("data-font");return}R.setAttribute("data-font",FONT);var id="pkfont_"+FONT;if(!document.getElementById(id)){var l=document.createElement("link");l.id=id;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+FONTS[FONT]+"&display=swap";document.head.appendChild(l)}}
window.pkSetFont=function(f){try{localStorage.setItem("pk_font",f)}catch(e){}applyFont(f)};
function applySkin(s){SKIN=BARS[s]?s:"classic";window.PK_SKIN=SKIN;if(SKIN==="classic")R.removeAttribute("data-skin");else R.setAttribute("data-skin",SKIN==="cream"||PALS[SKIN]?"cozy":SKIN);if(PALS[SKIN])R.setAttribute("data-pal",SKIN);else R.removeAttribute("data-pal");if(SKIN==="cream")R.setAttribute("data-cream","");else R.removeAttribute("data-cream");skinFonts()}
applySkin(SKIN);applyFont(FONT);
var MQ=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
function barColor(){var t=window.PK_THEME,dark=t==="dark"||(t!=="light"&&MQ&&MQ.matches);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",(BARS[SKIN]||BARS.classic)[dark?1:0])}
window.pkSetSkin=function(s){try{localStorage.setItem("pk_skin",s)}catch(e){}applySkin(s);barColor()};
if(MQ&&MQ.addEventListener)MQ.addEventListener("change",barColor);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",barColor);else barColor();barColor();
window.pkSetTheme=function(t){try{localStorage.setItem("pk_theme",t)}catch(e){}window.PK_THEME=t;if(t==="auto")R.removeAttribute("data-theme");else R.setAttribute("data-theme",t);barColor()};
if(LANG!=="id")return;
R.lang="id";

var D={"✎ Edit":"✎ Ubah","✎ Amount":"✎ Nominal","New amount":"Nominal baru","Type the new amount":"Ketik nominal baru","📅 Year":"📅 Setahun","Year in review":"Rekap setahun","Per month":"Per bulan","Most spent":"Paling boros","Least spent":"Paling hemat","Spent per month":"Pengeluaran per bulan","Spotlight":"Sorotan","Game top-ups":"Top-up game","Online shopping":"Belanja online","Money in from":"Uang masuk dari","Biggest expenses":"Pengeluaran terbesar","Previous year":"Tahun sebelumnya","Next year":"Tahun berikutnya","One-off":"Sekali saja","Big and rare, like a hospital bill or a laptop. Still counted as spending, but left out of the daily average and budget suggestions.":"Besar dan jarang, mis. biaya rumah sakit atau laptop. Tetap dihitung pengeluaran, tapi tidak ikut rata-rata harian dan saran budget.","other entry":"transaksi lain","other entries":"transaksi lain","No":"Tidak","Pick a period":"Pilih periode","Each period starts on the ":"Tiap periode mulai tanggal ","locked":"dikunci","Locked by the bank (minimum balance). Not included in this balance.":"Dikunci bank (saldo minimal). Tidak termasuk di saldo ini.","Own transfer":"Transfer sendiri","＋ Add selected":"＋ Tambah yang dipilih","Adding…":"Menambahkan…","Added from your statement":"Ditambahkan dari mutasi","Rows before you started Pocket are saved as history: they show in reports but don't change your wallet balance.":"Transaksi sebelum kamu mulai pakai Pocket disimpan sebagai riwayat: muncul di laporan, tapi tidak mengubah saldo wallet.","That PDF is too big. Send a shorter statement (under 8 MB).":"PDF-nya terlalu besar. Kirim mutasi yang lebih pendek (di bawah 8 MB).","Open":"Buka","Maybe paid from another wallet, not paid yet, or the amount is different.":"Mungkin dibayar pakai wallet lain, belum dibayar, atau nominalnya beda.","🔍 Check a bank statement":"🔍 Cek mutasi bank","Check a bank statement":"Cek mutasi bank","Reading your statement…":"Lagi baca mutasinya…","Couldn't read that picture. Try a clearer screenshot.":"Gambarnya tidak terbaca. Coba screenshot yang lebih jelas.","No transactions found in that picture.":"Tidak ada transaksi di gambar itu.","Pending":"Tertunda","＋ Add":"＋ Tambah","Matched by amount and date (up to 3 days apart).":"Dicocokkan dari nominal dan tanggal (selisih paling lama 3 hari).","Show amounts on this tab":"Tampilkan angka di tab ini","Hide amounts on this tab":"Sembunyikan angka di tab ini","Position in this tab":"Posisi di tab ini","↑ Up":"↑ Naik","↓ Down":"↓ Turun","Nothing to buy":"Tidak ada yang perlu dibeli","📤 Send":"📤 Kirim","Send list":"Kirim daftar","Shopping list":"Daftar belanja","Est. total":"Perkiraan total","List copied. Paste it in WhatsApp.":"Daftar disalin. Tempel di WhatsApp.","Couldn't copy. Try again.":"Gagal menyalin. Coba lagi.","Drop to scan":"Lepas untuk scan","Only photos or screenshots can be scanned":"Hanya foto atau screenshot yang bisa di-scan","Scanning the pasted picture…":"Lagi scan gambar yang ditempel…","Use this layout on":"Pakai tampilan ini di","This device":"Perangkat ini","All devices":"Semua perangkat","This layout is now used on all your devices":"Tampilan ini sekarang dipakai di semua perangkatmu","Each device keeps its own layout now":"Sekarang tiap perangkat punya tampilan sendiri","Spending calendar":"Kalender pengeluaran","Show / hide":"Tampil / sembunyi","Move to a tab":"Pindah tab","Tap a part, then pick the tab it goes to.":"Ketuk satu bagian, lalu pilih tab tujuannya.","This one stays where it is":"Yang ini tidak bisa dipindah","Pick a tab for":"Pilih tab untuk","Show or hide parts":"Tampilkan atau sembunyikan","Tap to show or hide. Hidden parts keep their data.":"Ketuk untuk tampilkan atau sembunyikan. Datanya tetap aman.","Ask for PIN when Pocket opens":"Minta PIN saat Pocket dibuka","On this device only. Locks again after 5 minutes away.":"Hanya di perangkat ini. Terkunci lagi setelah 5 menit ditinggal.","Enter your PIN to open Pocket":"Masukkan PIN untuk membuka Pocket","Pocket will ask for your PIN when it opens":"Pocket akan minta PIN saat dibuka","PIN on open turned off":"PIN saat dibuka dimatikan","Delivery and app fees":"Ongkir & biaya aplikasi","Who is it from?":"Dari siapa?","＋ Add name":"＋ Tambah nama","Show or hide each part of Pocket. Hidden parts keep their data.":"Tampilkan atau sembunyikan tiap bagian Pocket. Datanya tetap aman.","Home":"Beranda","Insights":"Analisis","Wallets":"Dompet","Adding":"Saat menambah","Other":"Lainnya","Salary plan":"Rencana gaji","Last week":"Minggu lalu","On hold":"Ditahan","This period":"Periode ini","Summary":"Ringkasan","Monthly report":"Laporan bulanan","Where income goes":"Ke mana pemasukan pergi","Spending per day":"Pengeluaran per hari","Trends and compare":"Tren dan perbandingan","Challenges":"Tantangan","Events":"Event","Savings goals":"Target tabungan","Pockets":"Kantong","Wishlist":"Wishlist","Debts":"Utang","Needs / Wants":"Kebutuhan / Keinginan","Claimable":"Bisa diklaim","Recently deleted":"Baru dihapus","House jobs":"Kerjaan rumah","Features":"Fitur","Extra features":"Fitur tambahan","Challenges, events, wishlist, pockets, debts, house jobs, claimable, needs/wants and extra charts. Anything with data still shows.":"Tantangan, event, wishlist, kantong, utang, kerjaan rumah, klaim, kebutuhan/keinginan dan grafik tambahan. Yang sudah ada isinya tetap tampil.","Extra features on":"Fitur tambahan aktif","Extra features hidden":"Fitur tambahan disembunyikan","Added":"Ditambah","Ticked":"Dicentang","Unticked":"Batal centang","Removed":"Dihapus","By store":"Per toko","List":"Daftar","No price yet":"Belum ada harga","Not a bill":"Bukan tagihan","Sort list":"Urutkan daftar","On your list":"Sudah di daftar","No notes in this period":"Belum ada catatan di periode ini","Previous period":"Periode sebelumnya","Next period":"Periode berikutnya","Ticked · moved to the bottom":"Dicentang · dipindah ke bawah","Clear ticked now":"Hapus yang dicentang","Ticked items cleared":"Yang dicentang sudah dihapus","🗑 Recently deleted":"🗑 Baru dihapus","Kept for 30 days on this phone. Restore puts it back exactly as it was.":"Disimpan 30 hari di HP ini. Pulihkan untuk mengembalikan persis seperti semula.","Restore":"Pulihkan","Nothing here.":"Kosong.","Couldn't restore. Try again.":"Tidak bisa dipulihkan. Coba lagi.","All months":"Semua bulan","🗑 Delete":"🗑 Hapus","Not paid yet":"Belum dibayar","App version":"Versi aplikasi","Tap to check for an update":"Ketuk untuk cek pembaruan","Checking…":"Mengecek…","You have the latest version":"Sudah versi terbaru","No internet. Try again later.":"Tidak ada internet. Coba lagi nanti.","Updating…":"Memperbarui…","Add, e.g. 200.000":"Tambah, mis. 200.000","Goal reached":"Target tercapai","By when?":"Kapan tercapai?","optional":"opsional","anything":"apa pun","All spending":"Semua pengeluaran","less than last period (":"lebih sedikit dari periode lalu (","more than last period (":"lebih banyak dari periode lalu (","Report":"Laporan","Monthly report":"Laporan bulanan","📄 Open report":"📄 Buka laporan","One page with everything for this period, compared with the one before. Save it as PDF or copy it.":"Satu halaman berisi semua untuk periode ini, dibandingkan dengan periode sebelumnya. Simpan sebagai PDF atau salin.","Challenges":"Tantangan","+ New challenge":"+ Tantangan baru","🎯 Challenges":"🎯 Tantangan","Days without spending on":"Hari tanpa belanja","Keep this period under":"Periode ini di bawah","days":"hari","Anything":"Apa pun","Try \"7 days without Fun & shopping\" or \"Food & drinks under Rp 1.000.000 this period\". Progress shows on Home.":"Coba \"7 hari tanpa Hiburan & belanja\" atau \"Makan & minum di bawah Rp 1.000.000 periode ini\". Progresnya muncul di Home.","Remove challenge":"Hapus tantangan","Challenge removed":"Tantangan dihapus","📅 Last week":"📅 Minggu lalu","Spent":"Terpakai","Most on":"Paling banyak","No-spend days":"Hari tanpa belanja","Nothing spent last week. Nice!":"Minggu lalu tidak ada pengeluaran. Mantap!","Less than the week before. Keep it going!":"Lebih hemat dari minggu sebelumnya. Lanjutkan!","Copy":"Salin","Save PDF":"Simpan PDF","Report copied":"Laporan disalin","Couldn't copy":"Tidak bisa disalin","Income":"Pemasukan","Left":"Sisa","Short":"Kurang","Per day":"Per hari","Entries":"Catatan","Where it went":"Ke mana uangnya","By wallet":"Per wallet","Bills":"Tagihan","Total bills":"Total tagihan","No bills recorded this period.":"Belum ada tagihan tercatat periode ini.","Events":"Acara","Biggest expense":"Pengeluaran terbesar","Compared with last period":"Dibanding periode lalu","No data for the period before.":"Belum ada data periode sebelumnya.","Nothing spent yet.":"Belum ada pengeluaran.","full period":"periode penuh","so far":"sejauh ini","Use your browser menu → Share → Print to save as PDF.":"Pakai menu browser → Bagikan → Cetak untuk simpan PDF.","Scan subscriptions":"Scan langganan","＋ Add details":"＋ Tambah detail","+ Details":"+ Detail","e.g. obat tante, paracetamol":"mis. obat tante, paracetamol","Details":"Detail","Pick 1 or more photos":"Pilih 1 foto atau lebih","Using the first 6 photos.":"Memakai 6 foto pertama.","Couldn't read those photos.":"Foto-foto itu tidak bisa dibaca.","nothing left for the other days":"tidak ada sisa untuk hari lain","💰 Salary plan":"💰 Rencana gajian","Payday! Here is a split for this period. Change any amount, then tap Do it.":"Gajian! Ini pembagian untuk periode ini. Ubah angkanya kalau perlu, lalu ketuk Jalankan.","Bills to pay":"Tagihan","Nothing left this period":"Tidak ada lagi periode ini","Move to savings":"Pindah ke tabungan","Set aside in this pocket":"Sisihkan di pocket ini","Left for daily life":"Sisa untuk sehari-hari","Not now":"Nanti saja","Do it":"Jalankan","More than your salary. Lower an amount.":"Lebih dari gajimu. Kurangi salah satu angka.","OK. The plan won't show again this period.":"Oke. Rencana tidak muncul lagi periode ini.","🎉 New entries go to":"🎉 Catatan baru masuk ke","+ New event":"+ Acara baru","Start":"Mulai","Stop":"Berhenti","On":"Aktif","Stop adding":"Berhenti menambah","Add to this again":"Tambah ke sini lagi","Event":"Acara","nothing yet":"belum ada","Remove from event":"Hapus dari acara","Stopped adding to the event":"Berhenti menambah ke acara","Planning a birthday, trip or Lebaran? Start an event, and everything you add while it is on is grouped here with its total, across months.":"Mau ultah, liburan atau Lebaran? Mulai acara, lalu semua yang kamu catat selama acara aktif dikumpulkan di sini lengkap dengan totalnya, lintas bulan.","Events":"Acara","Group spending with a #tag":"Kumpulkan pengeluaran pakai #tag","🔔 Remind me":"🔔 Ingatkan","✨ Fill empty ones from my average":"✨ Isi yang kosong dari rata-rataku","Not enough history yet. Try again after one full month.":"Riwayat belum cukup. Coba lagi setelah satu bulan penuh.","Nothing to fill: those categories already have limits or no spending.":"Tidak ada yang diisi: kategori itu sudah punya batas atau belum ada pengeluaran.","One file with everything: expenses, wallets, bills, budgets, Shopping lists and prices. Pocket also saves one by itself at the start of each month.":"Satu file berisi semuanya: pengeluaran, wallet, tagihan, budget, daftar belanja dan harga. Pocket juga menyimpan satu otomatis tiap awal bulan.","App background":"Latar aplikasi","Photo behind the whole app":"Foto di belakang seluruh aplikasi","Card photo":"Foto kartu","Photo on the Home balance card":"Foto di kartu saldo Home","Card photo set":"Foto kartu diganti","Card photo removed":"Foto kartu dihapus","See trends ▾":"Lihat tren ▾","🏪 Cheapest for your list":"🏪 Termurah untuk daftarmu","Pick what to add":"Pilih yang mau ditambahkan","📷 Scan subscriptions":"📷 Scan langganan","Add 11% PPN":"Tambah PPN 11%","Add to Bills":"Tambahkan ke Tagihan","Next payment":"Pembayaran berikutnya","Every":"Setiap","Month":"Bulan","Year":"Tahun","already in Bills":"sudah ada di Tagihan","Pick at least one":"Pilih minimal satu","Tick the subscriptions you want in Bills. Each one is saved as spending automatically on its payment day.":"Centang langganan yang mau dimasukkan ke Tagihan. Tiap langganan otomatis tercatat sebagai pengeluaran di tanggal bayarnya.","Google Play shows prices before tax. Example: Claude Rp 349.000 is charged Rp 387.390 at your bank.":"Google Play menampilkan harga sebelum pajak. Contoh: Claude Rp 349.000 ditagih Rp 387.390 di bank.","Food apps":"Aplikasi makanan","Refunds":"Refund","Hide trends ▴":"Sembunyikan tren ▴","See trends & monthly comparison ▾":"Lihat tren & perbandingan bulanan ▾","Pay now":"Bayar sekarang","Subscription":"Langganan","Internet":"Internet","Household":"Rumah tangga","Phone":"Pulsa","Insurance":"Asuransi","Installment":"Cicilan","Health":"Kesehatan","Wishlist":"Wishlist","+ Add to wishlist":"+ Tambah ke wishlist","Update price":"Ubah harga","+ Add savings":"+ Tambah tabungan","Ready to buy 🎉":"Siap dibeli 🎉","No pocket linked":"Belum ada kantong","Added to wishlist":"Masuk wishlist","Removed from wishlist":"Dihapus dari wishlist","Add the item and its price.":"Isi barang dan harganya.","Add something you want to buy. Pocket makes a pocket for it so you can save toward it.":"Tambahkan barang yang kamu incar. Pocket membuatkan kantong supaya kamu bisa menabung untuknya.","🔁 Subscriptions":"🔁 Langganan","Not using one anymore? Cancel it in the app or Play Store before it renews, then remove it here with + Add a bill → Recurring.":"Sudah tidak dipakai? Batalkan di aplikasinya atau Play Store sebelum diperpanjang, lalu hapus di sini lewat + Tambah tagihan.","Eating out":"Makan di luar","Rides":"Ojek & taksi","From discounts and vouchers on scanned receipts.":"Dari diskon dan voucher di struk yang kamu scan.","⏳ On hold":"⏳ Tertahan","Went through":"Jadi ditagih","Refunded":"Sudah refund","Tap to confirm":"Ketuk untuk yakin","Went through = the charge is final. Refunded = the money came back, so Pocket adds it back to your balance.":"Jadi ditagih = tagihannya final. Sudah refund = uangnya kembali, jadi Pocket menambahkannya lagi ke saldomu.","Marked as went through":"Ditandai jadi ditagih","🗓 Last period recap":"🗓 Rekap periode lalu","Money in":"Uang masuk","Got it":"Oke","Most went to":"Paling banyak untuk","Prices from receipt":"Harga dari struk","Untick anything you don't want to track":"Hilangkan centang yang tidak mau dicatat","Only goes to Prices by store. Not counted as spending.":"Hanya masuk ke Harga per toko. Tidak dihitung sebagai pengeluaran.","📷 Scan a receipt":"📷 Scan struk","Save every price on a shop receipt":"Simpan semua harga dari struk belanja","Add the price, e.g. 8k":"Tambahkan harganya, mis. 8k","Add the item name":"Tambahkan nama barangnya","Type something like: indomaret coca cola 8k":"Ketik seperti: indomaret coca cola 8k","Couldn't read items on that photo. Try a sharper one.":"Barang di foto itu tidak terbaca. Coba foto yang lebih jelas.","Tap a category to see every price you logged.":"Ketuk kategori untuk melihat semua harga yang pernah kamu catat.","Prices by store":"Harga per toko","Often tracked":"Sering dicatat","Item":"Barang","Store":"Toko","Date":"Tanggal","+ Log a price":"+ Catat harga","+ Price":"+ Harga","Only for comparing prices. Never counted as spending.":"Hanya untuk membandingkan harga. Tidak dihitung sebagai pengeluaran.","Type the price.":"Isi harganya.","Pick or type the item.":"Pilih atau ketik barangnya.","Where your income went":"Ke mana pemasukanmu pergi","Out of":"Dari","money in this period":"uang masuk periode ini","Needs and Wants come from the label on each expense. Left = money not spent yet.":"Kebutuhan dan Keinginan diambil dari label tiap pengeluaran. Sisa = uang yang belum terpakai.","Your money for the chosen day, week or month. Net cash flow = money in minus money out.":"Uangmu untuk hari, minggu, atau bulan yang dipilih. Arus kas bersih = uang masuk dikurangi uang keluar.","Where your spending went this period.":"Ke mana saja pengeluaranmu periode ini.","Daily average = spent so far ÷ days so far. At this pace = what you will have spent by the end of the period if you keep going like this.":"Rata-rata harian = total keluar ÷ jumlah hari sejauh ini. Dengan laju ini = perkiraan total pengeluaran di akhir periode kalau terus seperti sekarang.","Each bar is one day. The dotted line is your daily average.":"Tiap batang = satu hari. Garis putus-putus = rata-rata harianmu.","Spending per month. The striped bar is this month, which is not finished yet.":"Pengeluaran per bulan. Batang bergaris = bulan ini, belum selesai.","Money in and spending for each month. \"vs before\" is the change from the month before: green = you spent less, red = more.":"Uang masuk dan pengeluaran tiap bulan. \"vs before\" = perubahan dari bulan sebelumnya: hijau = lebih hemat, merah = lebih boros.","used":"terpakai","over":"lewat","Most on":"Paling banyak","Fun":"Hiburan","Family":"Keluarga","Health":"Kesehatan","Bills":"Tagihan","Bills left this month":"Sisa tagihan bulan ini","Paid":"Dibayar","Pay":"Bayar","Paid ✓":"Lunas ✓","Due today":"Hari ini","Tomorrow":"Besok","+ Add a bill":"+ Tambah tagihan","No bills yet":"Belum ada tagihan","Bills are saved as spending on their due day. Tap Pay if you pay earlier.":"Tagihan otomatis tercatat sebagai pengeluaran di tanggal jatuh temponya. Ketuk Bayar kalau kamu bayar lebih awal.","Often used":"Sering dipakai","tap to save today":"ketuk untuk simpan hari ini","Claimable":"Bisa diklaim","Claimed":"Sudah diklaim","Marked claimed":"Ditandai sudah diklaim","Running low":"Hampir habis","Pockets":"Kantong","+ New pocket":"+ Kantong baru","Add pocket":"Tambah kantong","Set aside part of your spendable money for a purpose. Nothing moves between wallets.":"Sisihkan sebagian uang yang bisa dipakai untuk tujuan tertentu. Tidak ada uang yang pindah dompet.","+ Add":"+ Isi","− Take":"− Ambil","Pocket added":"Kantong ditambah","Pocket removed":"Kantong dihapus","Give the pocket a name.":"Beri nama kantongnya.","Name, e.g. Emergency":"Nama, mis. Dana darurat","Amount":"Jumlah","Work or someone will pay this back. Listed in Activity until you mark it claimed.":"Kantor atau orang lain akan mengganti. Muncul di Aktivitas sampai kamu tandai sudah diklaim.","Allow the microphone to use voice":"Izinkan mikrofon untuk memakai suara","All":"Semua","Food":"Makanan","Tick what you need to buy. Prices below are only tracked, never counted as spending.":"Centang barang yang perlu dibeli. Harga di bawah hanya dicatat, tidak dihitung sebagai pengeluaran.","Nothing to buy. Add an item below.":"Belum ada yang perlu dibeli. Tambah barang di bawah.","No prices in this category yet.":"Belum ada harga di kategori ini.","New item, e.g. Minyak goreng":"Barang baru, mis. Minyak goreng","Item, e.g. Coca Cola":"Barang, mis. Coca Cola","Store":"Toko","Price":"Harga","Save price":"Simpan harga","Tap again to clear":"Ketuk lagi untuk mengosongkan","List cleared":"Daftar dikosongkan","My wallets":"Dompetmu","Tap a card to open it":"Ketuk kartu untuk membukanya","Bank account":"Rekening bank","Wallet":"Dompet","‹ All wallets":"‹ Semua dompet","Balance":"Saldo","Update":"Perbarui","Start of period":"Awal periode","Money in":"Uang masuk","Spent":"Terpakai","+ Savings target":"+ Target nabung","Transactions in this wallet":"Transaksi di dompet ini","No transactions in this period.":"Belum ada transaksi di periode ini.","Shopping list":"Daftar belanja","Share":"Bagikan","Clear list":"Kosongkan daftar","Buy again":"Rekomendasi","Note history":"Riwayat note","Added":"Ditambah","Ticked":"Dicentang","Unticked":"Centang dibatalkan","Removed":"Dihapus","Prices by store":"Harga per toko","Log a price":"Catat harga","Drinks":"Minuman","Cleaning":"Kebersihan","Personal care":"Perawatan","Add to Shopping":"Tambah ke Shopping","Shopping note":"Note barang","Goes on your shopping list":"Masuk ke daftar belanja","Price tracking":"Tracking harga","Log a price per store":"Catat harga per toko","Total in":"Total di","wallets":"rekening","List copied":"Daftar disalin","Can't share here":"Tidak bisa dibagikan di sini","House jobs":"Jadwal rumah","Chores that repeat every few days, weeks, months or years":"Pekerjaan rumah yang berulang tiap beberapa hari, minggu, bulan atau tahun","Done":"Sudah","Add job":"Tambah","Delete":"Hapus","Added":"Ditambah","Removed":"Dihapus","Background photo":"Foto latar","Shown behind the app and the balance card":"Tampil di belakang app dan kartu saldo","Choose":"Pilih","Remove":"Hapus","Background removed":"Latar dihapus","Background set":"Latar diganti","Photo too big to save on this phone":"Foto terlalu besar untuk disimpan di HP ini","Couldn't read that photo":"Foto tidak bisa dibaca","Quick add":"Tambah cepat","Save and add another":"Simpan & tambah lagi","Needs":"Kebutuhan","Wants":"Keinginan","Saved":"Ditabung","Left":"Sisa","Auto · Needs":"Otomatis · Kebutuhan","Auto · Wants":"Otomatis · Keinginan","Income source":"Sumber pemasukan","Salary":"Gaji","Where the money flows this period":"Ke mana uang mengalir periode ini","Total in":"Total masuk","Percent of income":"Persen dari pemasukan",
// app shell
"Connect Pocket to your server to start. Open your":"Sambungkan Pocket ke servermu untuk mulai. Buka link",
"link (from your Apps Script deployment) and tap":"(dari deployment Apps Script) lalu ketuk",
"Or paste the connect link here:":"Atau tempel link connect di sini:",
"Connect":"Sambungkan",
"Enter your PIN":"Masukkan PIN",
"Clear":"Hapus","Use fingerprint":"Pakai sidik jari","Cancel":"Batal",
"Forgot your PIN? Ask Claude in your chat to reset it.":"Lupa PIN? Minta Claude di chat untuk meresetnya.",
"Demo · sample data, nothing is saved":"Demo · data contoh, tidak ada yang disimpan",
"Loading…":"Memuat…",
"Left to spend":"Sisa untuk belanja","Left from income":"Sisa dari pemasukan",
"Over budget":"Lewat budget","Over your income":"Melebihi pemasukan",
"Edit budget":"Ubah budget","Add a budget (optional)":"Tambah budget (opsional)","Set total budget":"Atur total budget",
"Save":"Simpan","Update":"Perbarui","Salary":"Gaji",
"You can spend":"Kamu bisa belanja",
"Where it went":"Ke mana uangnya","Highlights":"Sorotan",
"Biggest day:":"Hari terboros:","Still owed to you:":"Belum dibayar ke kamu:","Biggest expense:":"Pengeluaran terbesar:","Daily average:":"Rata-rata harian:",
"Money in":"Uang masuk","Spent":"Terpakai","Saved":"Tersisa",
"Export to Excel":"Ekspor ke Excel",
"Today":"Hari ini","today":"hari ini","Yesterday":"Kemarin","Edit":"Ubah","Delete":"Hapus",
"This period":"Periode ini","Daily average":"Rata-rata harian","Month-end forecast":"Perkiraan akhir bulan",
"Top category":"Kategori teratas","Daily spending":"Pengeluaran harian","Hide amounts":"Sembunyikan angka","↩ Yesterday":"↩ Kemarin","⭐ Data":"⭐ Kuota","📅 Calendar":"📅 Kalender","🛣️ Road":"🛣️ Jalan","Payday (estimate)":"Gajian (perkiraan)","Anytime":"Kapan saja","Nothing coming up in the next 30 days. Add bills in Bills, or money people owe you in Wallets → Debts.":"Tidak ada yang akan datang 30 hari ke depan. Tambah tagihan di Tagihan, atau piutang di Dompet → Utang.","Bills, payday and money people owe you, for the next 30 days. Payday is a guess from your past salary.":"Tagihan, gajian, dan piutang untuk 30 hari ke depan. Gajian ditebak dari riwayat gajimu.","Savings ÷ your usual monthly spending":"Tabungan ÷ pengeluaran sebulan biasanya","Next":"Berikutnya","🎨 Card look":"🎨 Tampilan kartu","Classic":"Klasik","Ocean":"Laut","Gold":"Emas","Platinum":"Platinum","Midnight":"Tengah malam","Rose":"Mawar","Mint":"Mint","Sunset":"Senja","Aurora":"Aurora","Batik":"Batik","Money left this period":"Sisa uang periode ini","The base":"Dasar perbandingan","No income yet":"Belum ada pemasukan","Moved to savings":"Dipindah ke tabungan","/month":"/bulan","Left this month":"Sisa bulan ini","This year":"Tahun ini","Active":"Aktif","Next 7 days":"7 hari ke depan","Later":"Nanti","Paused":"Dijeda","Yearly":"Tahunan","Monthly":"Bulanan","Not using one anymore? Cancel it in the app or Play Store before it renews, then tap 🗑 here. ❚❚ pauses it, so Pocket stops counting it until you resume.":"Sudah tidak dipakai? Batalkan di aplikasinya atau Play Store sebelum diperpanjang, lalu ketuk 🗑 di sini. ❚❚ menjeda, jadi Pocket berhenti menghitungnya sampai kamu lanjutkan.","🧾 Bills this period":"🧾 Tagihan periode ini","Due":"Jatuh tempo","Budgets":"Anggaran","Edit limits":"Ubah batas","🎮 Game top-ups":"🎮 Top-up game","Over budget":"Lewat batas","Near the limit":"Hampir habis","Under budget":"Masih aman","Over by":"Lewat","Limit used up for this period":"Batas periode ini sudah habis","Period ended":"Periode sudah selesai","✨ Suggest limits":"✨ Sarankan batas","No limits yet. Pocket can suggest them from your last 3 months, then you can tweak each one.":"Belum ada batas. Pocket bisa menyarankan dari 3 bulan terakhirmu, lalu kamu atur sendiri.","Limit":"Batas","Net worth":"Kekayaan bersih","Emergency fund":"Dana darurat","Money in":"Masuk","Money out":"Keluar","Still reading… trying once more":"Masih membaca… mencoba sekali lagi","The reader is busy right now. Type it instead (e.g. Boost Juice 65k) or try the photo again in a minute.":"Pembaca struk lagi sibuk. Ketik saja (mis. Boost Juice 65k) atau coba fotonya lagi sebentar lagi.","⭐ Star":"⭐ Bintang","Mark it as special. Search ⭐ in Activity to see them all. Starred top-ups to the same number get the star by themselves next time.":"Tandai spesial. Cari ⭐ di Aktivitas untuk lihat semuanya. Isi pulsa/transfer ke nomor yang sama nanti otomatis dapat bintang.","Last day of this period":"Hari terakhir periode ini","Forgot your PIN? See Help → Forgot your PIN.":"Lupa PIN? Lihat Bantuan → Lupa PIN.","Oops, something went wrong.":"Ups, ada yang error.","Your data is safe in your Google Sheet.":"Datamu tetap aman di Google Sheet.","Reload":"Muat ulang","Copy details":"Salin detail","Close":"Tutup","Copied":"Disalin","Amounts are hidden. Tap the eye on Home to show them.":"Angka sedang disembunyikan. Ketuk ikon mata di Beranda untuk menampilkan.","Show amounts":"Tampilkan angka","Copy number":"Salin angka","Summary copied":"Ringkasan disalin","Couldn't copy. Try again.":"Gagal menyalin. Coba lagi.","Reset filters":"Reset filter","+ Add a transaction":"+ Tambah transaksi","Nothing matches this search or filter.":"Tidak ada yang cocok dengan pencarian atau filter ini.","Font":"Font","▲▼ compared with last month":"▲▼ dibanding bulan lalu","Connect link":"Link connect","Copy":"Salin","Open this link on another phone, tablet or laptop to see the same data. Keep it private: anyone with it can see and change your Pocket.":"Buka link ini di HP, tablet, atau laptop lain untuk melihat data yang sama. Jangan dibagikan: siapa pun yang punya link ini bisa melihat dan mengubah Pocket-mu.","Unlocked. Tap Copy again.":"Sudah terbuka. Ketuk Salin lagi.","Set a PIN first: ⋮ → Balance PIN":"Pasang PIN dulu: ⋮ → PIN saldo","Connect link copied":"Link connect disalin","Couldn't copy. Press and hold the link to copy it.":"Gagal menyalin. Tekan lama link-nya untuk menyalin.","Calendar":"Kalender","List":"Daftar","Green = money in · red = money out · darker red = bigger spending day. Tap a day for details.":"Hijau = uang masuk · merah = uang keluar · makin merah = makin boros. Ketuk tanggal untuk rinciannya.","Per day":"Per hari","Nothing recorded in this period yet.":"Belum ada catatan di periode ini.","Transactions":"Transaksi",
"Compare by month":"Bandingkan per bulan","Compare by year":"Bandingkan per tahun",
"By month":"Per bulan","By year":"Per tahun","Period":"Periode","vs before":"vs sebelumnya","now":"sekarang",
"Average":"Rata-rata","Category":"Kategori","Change":"Perubahan","Total":"Total",
"Spending by category per year":"Pengeluaran per kategori per tahun",
"Nothing to compare yet. Come back after a period or two.":"Belum ada yang bisa dibandingkan. Cek lagi setelah satu-dua periode.",
"Categories show up here once you add expenses.":"Kategori muncul di sini setelah kamu mencatat pengeluaran.",
"Nothing matches this search or filter.":"Tidak ada yang cocok dengan pencarian atau filter ini.",
"Ask Pocket":"Tanya Pocket","Answers by Gemini, from your own expenses":"Dijawab Gemini, dari pengeluaranmu sendiri",
"Ask":"Tanya",
"Where did most of my money go this month?":"Uangku paling banyak habis ke mana bulan ini?",
"How much did I spend on Gojek this month?":"Berapa pengeluaranku untuk Gojek bulan ini?",
"Am I spending more than last month?":"Apa pengeluaranku lebih banyak dari bulan lalu?",
"What was my biggest expense this month?":"Apa pengeluaran terbesarku bulan ini?",
"Pocket says":"Kata Pocket",
"Savings goals":"Target tabungan","Savings goal":"Target tabungan",
"No goals yet. Give your savings a name and a target.":"Belum ada target. Beri nama dan target untuk tabunganmu.",
"New goal":"Target baru","Add goal":"Tambah target","Goal reached":"Target tercapai",
"Debts":"Utang piutang","Adjusts the wallet you paid from":"Ikut mengubah saldo dompet yang dipakai",
"Owed to you":"Piutang (orang utang ke kamu)","You owe":"Utangmu",
"All clear. Nobody owes anybody.":"Beres. Tidak ada utang piutang.",
"New debt":"Catat utang","I lent money":"Aku meminjamkan","I borrowed":"Aku meminjam","Save debt":"Simpan",
"Or just type in the bar:":"Atau langsung ketik di kolom input:",
"owes you":"utang ke kamu","paid you back":"sudah bayar ke kamu","You paid":"Kamu bayar",
"debt · not counted as spending":"utang · tidak dihitung pengeluaran","paid in full · debt · not counted as spending":"lunas · utang · tidak dihitung pengeluaran",
"savings · not counted as spending":"tabungan · tidak dihitung pengeluaran",
"Add expense":"Tambah pengeluaran","Quick type":"Ketik cepat","Detailed":"Detail",
"Type what and how much; the category fills itself. Add several at once with commas:":"Ketik apa dan berapa, kategorinya terisi sendiri. Bisa sekaligus banyak, pisahkan dengan koma:",
". Add":". Tambahkan","yesterday":"kemarin",
"if it wasn't today. Money in?":"kalau bukan hari ini. Uang masuk?",
"or":"atau","is saved as income. Putting money aside?":"dicatat sebagai pemasukan. Mau menyisihkan uang?",
". Wrong category? Change it in the preview and Pocket will remember.":". Kategori salah? Ganti di pratinjau, Pocket akan mengingatnya.",
"Scan a receipt":"Scan struk","Camera":"Kamera","Gallery":"Galeri",
"Reading your receipt…":"Membaca struk…",
"Receipt read. Check the details, then tap Save.":"Struk terbaca. Cek detailnya, lalu ketuk Simpan.",
"Couldn't find a total on that photo. Try a sharper one.":"Total tidak ketemu di foto itu. Coba foto yang lebih jelas.",
"Receipt scanning is turned off.":"Scan struk sedang mati.",
"Amount":"Jumlah","Note":"Catatan","Date":"Tanggal","Wallet":"Dompet","Cancel edit":"Batal ubah",
"Income":"Pemasukan","Other":"Lainnya",
"Food & drinks":"Makan & minum","Groceries":"Belanja harian","Transport":"Transportasi",
"Bills & top-ups":"Tagihan & isi ulang","Health":"Kesehatan","Fun & shopping":"Hiburan & belanja",
"Family & giving":"Keluarga & sedekah","Savings":"Tabungan",
"Undo":"Urungkan",
// settings page
"Settings":"Pengaturan","Account":"Akun","Your name":"Namamu","Books":"Buku",
"Wallets":"Dompet","Balances":"Saldo","See and fix wallet balances":"Lihat dan sesuaikan saldo dompet",
"Wallet setup":"Atur dompet","Default wallet":"Dompet utama",
"Money":"Keuangan","Cut-off date":"Tanggal cut-off","When your month starts":"Awal bulanmu",
"Monthly budget":"Budget bulanan","Category budgets":"Budget per kategori","Recurring bills":"Tagihan rutin",
"Security":"Keamanan","Balance PIN & fingerprint":"PIN saldo & sidik jari","Balance PIN":"PIN saldo",
"AI":"AI","Gemini key":"Kunci Gemini","For receipt scanning and Ask Pocket":"Untuk scan struk dan Tanya Pocket",
"AI key":"Kunci AI","AI key (Gemini)":"Kunci AI (Gemini)",
"Data":"Data","Sync & backup":"Sinkron & backup","Data & backup":"Data & backup",
"Appearance":"Tampilan","Language":"Bahasa","Theme":"Tema","Auto":"Otomatis","Light":"Terang","Dark":"Gelap",
"Follows your phone":"Mengikuti HP",
"Off":"Mati","On":"Aktif","Set":"Sudah diisi","Not set":"Belum diisi","None":"Tidak ada",
"On this phone":"Di HP ini","This phone":"HP ini","Lock now":"Kunci sekarang",
// sections
"Spendable":"Bisa dipakai","Fix":"Sesuaikan","Move money":"Pindah uang","Move":"Pindahkan",
"Show balances":"Tampilkan saldo","Hide balances":"Sembunyikan saldo",
"Actual balance":"Saldo sebenarnya","Match balance":"Samakan saldo","Check and save":"Cek dan simpan",
"Already matches. Nothing to fix.":"Sudah sama. Tidak ada yang perlu disesuaikan.",
"Wallet balances now:":"Saldo dompet sekarang:","Unrecorded money in":"Uang masuk tak tercatat",
"What was it probably?":"Kira-kira untuk apa?","What was it probably":"Kira-kira untuk apa",
"Your cut-off or payday. Each month runs from this day until the day before it next month.":"Tanggal cut-off atau gajian. Tiap bulan berjalan dari tanggal ini sampai sehari sebelumnya di bulan berikutnya.",
"1st (calendar month)":"Tanggal 1 (bulan kalender)",
"Used when you don't name a wallet, e.g. plain":"Dipakai kalau kamu tidak menyebut dompet, misalnya cukup",
"Each place you keep money, with its balance before you started using Pocket. Tick":"Setiap tempat kamu menyimpan uang, dengan saldonya sebelum mulai memakai Pocket. Centang",
"for money you keep aside and don't spend. Removing a wallet moves its entries to your default wallet.":"untuk uang yang disisihkan dan tidak dipakai. Menghapus dompet memindahkan catatannya ke dompet utama.",
"Add":"Tambah","Save wallets":"Simpan dompet","Wallets saved":"Dompet disimpan",
"Keep at least one everyday wallet.":"Sisakan minimal satu dompet harian.",
"Optional. Empty or 0 means no limit, so you can spend freely there.":"Opsional. Kosong atau 0 berarti tanpa batas, jadi bebas belanja di situ.",
"Total of limits":"Total batas","Save budgets":"Simpan budget","Category budgets saved":"Budget kategori disimpan",
"Set PIN":"Atur PIN","Turn off PIN":"Matikan PIN","Change PIN":"Ganti PIN","Balance PIN saved":"PIN saldo disimpan",
"Balance PIN is off. Anyone can tap the eye to see your balances. Set a 6-digit PIN to protect them.":"PIN saldo mati. Siapa pun bisa mengetuk ikon mata untuk melihat saldomu. Atur PIN 6 angka untuk melindunginya.",
"Balance PIN is on. Your wallet balances stay hidden until you tap the eye and enter this PIN. They hide again when you close Balances or leave Pocket.":"PIN saldo aktif. Saldo dompet tersembunyi sampai kamu mengetuk ikon mata dan memasukkan PIN. Saldo tersembunyi lagi saat kamu menutup Saldo atau keluar dari Pocket.",
"To change or turn off your PIN, open Balances, tap the eye and enter your current PIN first.":"Untuk mengganti atau mematikan PIN, buka Saldo, ketuk ikon mata, lalu masukkan PIN-mu dulu.",
"Use exactly 6 digits.":"Harus tepat 6 angka.","The two PINs don't match.":"Kedua PIN tidak sama.",
"Use fingerprint to show balances":"Pakai sidik jari untuk melihat saldo",
"Fingerprint is on":"Sidik jari aktif","Fingerprint is on · tap to turn off":"Sidik jari aktif · ketuk untuk mematikan",
"Fingerprint setup was cancelled.":"Pengaturan sidik jari dibatalkan.","Fingerprint turned off":"Sidik jari dimatikan",
"Fingerprint didn't work. Enter your PIN.":"Sidik jari gagal. Masukkan PIN.",
"Receipt scanning and Ask Pocket use Google Gemini. Get a free key at":"Scan struk dan Tanya Pocket memakai Google Gemini. Ambil kunci gratis di",
"Get API key":"Get API key",
", then paste it here. It stays on your phone (or your Pocket server, if you connected one).":", lalu tempel di sini. Kuncinya tersimpan di HP-mu (atau di server Pocket kalau tersambung).",
"That doesn't look like a Gemini key.":"Itu sepertinya bukan kunci Gemini.","AI key saved":"Kunci AI disimpan",
"Add your free Gemini key first: ⋮ → AI key.":"Isi dulu kunci Gemini gratismu: ⋮ → Kunci AI.",
"Your Gemini key isn't valid. Check it in ⋮ → AI key.":"Kunci Gemini tidak valid. Cek di ⋮ → Kunci AI.",
"Gemini's free limit is reached for now. Try again later.":"Batas gratis Gemini sedang habis. Coba lagi nanti.",
"Couldn't reach the AI. Check your connection and try again.":"AI tidak bisa dihubungi. Cek koneksi lalu coba lagi.",
"Sync now":"Sinkron sekarang","Download backup":"Unduh backup","Restore from backup":"Pulihkan dari backup",
"Moved your server? Paste the new connect link:":"Server pindah? Tempel link connect yang baru:",
"Your data is saved on this phone. Pocket saves a backup to your Downloads folder automatically the first time you open it after each cut-off. Keep the newest one; older ones can be deleted.":"Datamu tersimpan di HP ini. Pocket otomatis menyimpan backup ke folder Download saat pertama dibuka setelah tiap cut-off. Simpan yang terbaru, yang lama boleh dihapus.",
"Your data is in the Google Sheet “Pocket data” in your Drive.":"Datamu ada di Google Sheet “Pocket data” di Drive-mu.",
"Everything is synced.":"Semua sudah tersinkron.","Not connected.":"Belum tersambung.",
"Backup downloaded":"Backup diunduh","Backup restored":"Backup dipulihkan",
"Monthly backup saved to Downloads":"Backup bulanan disimpan ke Download",
"That file isn't a Pocket backup.":"File itu bukan backup Pocket.","That isn't a Pocket link.":"Itu bukan link Pocket.",
"Bills that repeat every month. Each one only counts once its day arrives, never early.":"Tagihan yang berulang tiap bulan. Baru dihitung saat tanggalnya tiba, tidak pernah lebih awal.",
"Remove":"Hapus","Add recurring":"Tambah tagihan rutin",
// nav
"Home":"Beranda","Activity":"Aktivitas","Insights":"Analisis","Goals":"Target",
// toasts & errors
"Category updated":"Kategori diperbarui","Cleared settled debts":"Utang lunas dibersihkan",
"Couldn't delete. Try again.":"Gagal menghapus. Coba lagi.","Couldn't export. Try again.":"Gagal ekspor. Coba lagi.",
"Couldn't reach your server.":"Server tidak bisa dihubungi.","Couldn't reach your server. Try again later.":"Server tidak bisa dihubungi. Coba lagi nanti.",
"Couldn't save the budget.":"Gagal menyimpan budget.","Couldn't save. Try again.":"Gagal menyimpan. Coba lagi.",
"Couldn't update. Try again.":"Gagal memperbarui. Coba lagi.","Couldn't save. Check your connection.":"Gagal menyimpan. Cek koneksi.",
"Enter an amount first.":"Isi jumlahnya dulu.","Enter an amount.":"Isi jumlahnya.","Pick a date.":"Pilih tanggal.",
"Pick two different wallets.":"Pilih dua dompet yang berbeda.","Some lines are missing an amount.":"Ada baris yang belum ada jumlahnya.",
"Add a name and a target.":"Isi nama dan targetnya.","Add a name and an amount.":"Isi nama dan jumlahnya.",
"A download is already waiting. Try again in a moment.":"Masih ada unduhan yang menunggu. Coba lagi sebentar lagi.",
"Offline. Showing your last saved data.":"Offline. Menampilkan data terakhir yang tersimpan.",
"Offline. Your changes will sync when you're back online.":"Offline. Perubahanmu akan tersinkron saat online lagi.",
"Still loading, one moment.":"Masih memuat, sebentar.","Still opening… check your connection.":"Masih membuka… cek koneksimu.",
"This app can't save files. Open Pocket in a browser to export.":"Aplikasi ini tidak bisa menyimpan file. Buka Pocket di browser untuk ekspor.",
"This period is complete.":"Periode ini sudah selesai.","This month's spending":"Pengeluaran bulan ini",
"Server key changed. Reconnect in ⋮ → Pocket server.":"Kunci server berubah. Sambungkan ulang di Pengaturan → Sinkron & backup.",
"Close recap":"Tutup rekap","last period":"periode lalu",
// aria / placeholders
"Previous month":"Bulan sebelumnya","Next month":"Bulan berikutnya","Detailed form":"Form detail",
"Type an expense":"Ketik pengeluaran","Optional. Empty means no budget":"Opsional. Kosong berarti tanpa budget",
"Period recap":"Rekap periode","Search notes…":"Cari catatan…","Search notes":"Cari catatan",
"Spending per day":"Pengeluaran per hari","Compare":"Bandingkan","Ask about your spending":"Tanya soal pengeluaranmu",
"e.g. how much on Gojek this month?":"mis. berapa untuk Gojek bulan ini?","Ask a question":"Ajukan pertanyaan",
"Goal, e.g. Holiday to Bali":"Target, mis. Liburan ke Bali","Goal name":"Nama target",
"Target, e.g. 5.000.000":"Target, mis. 5.000.000","Target amount":"Jumlah target","Direction":"Arah",
"Who, e.g. Rina":"Siapa, mis. Rina","Person":"Orang","Note (optional)":"Catatan (opsional)",
"Close":"Tutup","e.g. Lunch at the canteen":"mis. Makan siang di kantin","Back":"Kembali",
"From wallet":"Dari dompet","To wallet":"Ke dompet","Amount, e.g. 100.000":"Jumlah, mis. 100.000",
"Amount to move":"Jumlah yang dipindah","Day the month starts":"Tanggal awal bulan",
"Add a wallet, e.g. Jago":"Tambah dompet, mis. Jago","New wallet name":"Nama dompet baru","No limit":"Tanpa batas",
"New 6-digit PIN":"PIN baru 6 angka","New PIN":"PIN baru","Repeat PIN":"Ulangi PIN",
"Paste your Gemini API key":"Tempel kunci API Gemini","Gemini API key":"Kunci API Gemini",
"Day of month":"Tanggal","Recurring expense and amount":"Tagihan rutin dan jumlahnya",
"Sections":"Bagian","Wallet name":"Nama dompet","Balance 0":"Saldo 0","Starting balance":"Saldo awal",
"Enter PIN to show balances":"Masukkan PIN untuk melihat saldo","Connect link":"Link connect",
"Type an expense like":"Ketik pengeluaran seperti","to save it, or ask anything about your money.":"untuk mencatat, atau tanya apa saja soal keuanganmu.","gojek 200k or a question":"gojek 200k atau pertanyaan","Type an expense or a question":"Ketik pengeluaran atau pertanyaan","Send":"Kirim","Thinking…":"Sedang berpikir…","Pull to sync":"Tarik untuk sinkron","Release to sync":"Lepas untuk sinkron","Syncing…":"Menyinkron…","Saved on this phone":"Tersimpan di HP ini","Synced":"Tersinkron","Save image":"Simpan gambar","Recap image saved to Downloads":"Gambar rekap disimpan ke Download","Help":"Bantuan","Help & troubleshooting":"Bantuan & solusi masalah","What to do when something looks wrong":"Yang harus dilakukan kalau ada yang aneh","Overspent":"Lebih belanja","due today":"jatuh tempo hari ini","due tomorrow":"jatuh tempo besok","All categories":"Semua kategori","All wallets":"Semua dompet","Transfers":"Transfer","Transfer":"Transfer","Filter by category":"Filter kategori","Filter by wallet":"Filter dompet","6-month trend":"Tren 6 bulan","All spending":"Semua pengeluaran","Trend category":"Kategori tren","Trends appear after your first full month.":"Tren muncul setelah bulan pertamamu selesai.","transfer · not counted as spending":"transfer · tidak dihitung pengeluaran","Fee (optional), e.g. 1.000":"Biaya (opsional), mis. 1.000","Transfer fee":"Biaya transfer","No fee":"Tanpa biaya","Other…":"Lainnya…","Any transfer fee?":"Ada biaya transfer?","New month: check that your wallet balances match your bank and e-wallet apps. Tap to open Balances.":"Bulan baru: cek apakah saldo dompet sama dengan di aplikasi bank dan e-wallet. Ketuk untuk buka Saldo.","Add expense…":"Tambah pengeluaran…","Add expense or ask…":"Tambah pengeluaran atau tanya…","Type an expense to save it, or ask anything about your money.":"Ketik pengeluaran untuk mencatat, atau tanya apa saja soal keuanganmu.","Items bought":"Barang yang dibeli","optional":"opsional","One item per line, e.g. Milk 2x 18.500":"Satu barang per baris, mis. Susu 2x 18.500","Shows after 5 days":"Muncul setelah 5 hari","Items bought":"Barang yang dibeli","Money back":"Uang kembali","Cashback":"Cashback","Refund":"Refund","Reimburse":"Reimburse","Update transfer":"Perbarui transfer","Split into separate categories":"Pisah per kategori","Pick a category for each item, then tap Save.":"Pilih kategori tiap barang, lalu ketuk Simpan.","📷 View receipt photo":"📷 Lihat foto struk","Receipt photo":"Foto struk","Saving receipt photo…":"Menyimpan foto struk…","Delete":"Hapus","Couldn’t find that entry. Try the note and day, e.g. “nasi kemarin jadi 5k”":"Catatan itu tidak ketemu. Sebut nama dan harinya, mis. “nasi kemarin jadi 5k”","Only some items are mine":"Hanya sebagian barang punyaku","Tick the items that are yours":"Centang barang punyamu","Group order: your items are ticked":"Pesanan grup: barangmu sudah dicentang","Group order: tick the items that are yours":"Pesanan grup: centang barang punyamu","Tick at least one item.":"Centang minimal satu barang.","Group order: your share is ticked":"Pesanan grup: bagianmu sudah dicentang","Group order: tick your name":"Pesanan grup: centang namamu","Save name":"Simpan nama","Not saved yet":"Belum disimpan","Not set yet":"Belum diisi","Name saved":"Nama disimpan","Name cleared":"Nama dihapus","Tick at least one name.":"Centang minimal satu nama.","I treat (my spending)":"Aku traktir (pengeluaranku)","No wallet (balance unchanged)":"Tanpa dompet (saldo tetap)","Group order: check which items are yours, then Save.":"Pesanan grup: cek barang punyamu, lalu Simpan.","Used to find your items in group orders. Add nicknames too, separated by commas.":"Dipakai untuk menemukan barangmu di pesanan grup. Tambahkan nama panggilan juga, pisahkan dengan koma.","Only mine":"Hanya punyaku","I paid for everyone (my treat)":"Aku bayar semua (traktir)","I paid for everyone first (they owe me)":"Aku bayar semua dulu (mereka utang)","Home shows":"Tampilan Beranda","Spending":"Pengeluaran","Left from income":"Sisa dari pemasukan","Left from salary":"Sisa dari gaji","Over your salary":"Melebihi gaji","Spent":"Terpakai","Add amounts myself":"Isi sendiri","Tracking by hand":"Diisi manual","🔒 Balance hidden · tap to show":"🔒 Saldo tersembunyi · ketuk untuk lihat","How to track this goal":"Cara melacak target ini","Balance of all wallets":"Saldo semua dompet","Follows the balance of all wallets":"Mengikuti saldo semua dompet","Now follows all wallets":"Sekarang mengikuti semua dompet","All wallets":"Semua dompet","+ Target":"+ Target","+ Record a debt":"+ Catat utang","Save changes":"Simpan perubahan","Delete this goal":"Hapus target ini","Total balance":"Total saldo","On hold":"Tertahan","Still on hold":"Masih tertahan","Pending at the bank. Untick once it clears. If the bank releases it, delete the entry.":"Masih pending di bank. Hapus centang setelah selesai. Kalau dananya dikembalikan bank, hapus catatan ini.","Tap the category again to close · dates are in Activity":"Ketuk kategori lagi untuk menutup · tanggalnya ada di Aktivitas","Fees and discounts are shared across the items · dates are in Activity":"Ongkir dan diskon dibagi ke tiap barang · tanggalnya ada di Aktivitas","Style":"Gaya","Summary":"Ringkasan","Day":"Hari","Week":"Minggu","Month":"Bulan","Expenses":"Pengeluaran","Net cash flow":"Arus kas bersih","Tap to show":"Ketuk untuk lihat","All wallets, today":"Semua dompet, hari ini","This wk":"Mgg ini","Net":"Bersih","Net (number under the line)":"Bersih (angka di bawah garis)","lunch 25k, coffee 18k":"makan 25k, kopi 18k","Shared with you":"Dibagikan ke kamu","Your personal book":"Buku pribadimu"
};

var P=[[/^(\d+ \w+) · today$/,"$1 · hari ini"],[/^(\d+ \w+) · tomorrow$/,"$1 · besok"],[/^(\d+ \w+) · in (\d+) days$/,"$1 · $2 hari lagi"],[/^(\d+ \w+) · (\d+) days? late$/,"$1 · telat $2 hari"],[/^Collect from (.+)$/,"Tagih $1"],[/^Pay back (.+)$/,"Bayar ke $1"],[/^Card look: (.+)$/,(m,a)=>"Tampilan kartu: "+(window.pkT?pkT(a):a)],[/^([↑↓]) ([\d.,]+)% vs last period$/,"$1 $2% dibanding periode lalu"],[/^(\d+)% of income$/,"$1% dari pemasukan"],[/^Paused (.+)$/,"Dijeda: $1"],[/^Resumed (.+)$/,"Dilanjutkan: $1"],[/^(\d+)\/(\d+) paid$/,"$1/$2 lunas"],[/^(Rp [\d.]+)\/day for (\d+) more days?$/,"$1/hari untuk $2 hari lagi"],[/^(Rp [\d.]+) spent this month · Top-up ML & Roblox$/,"$1 terpakai bulan ini · Top-up ML & Roblox"],[/^(Up|Down) (Rp [\d.]+) this period$/,(m,a,b)=>(a==="Up"?"Naik ":"Turun ")+b+" periode ini"],[/^One-off costs this year: (Rp [\d.]+)$/,"Biaya sekali saja tahun ini: $1"],[/^Move them to (.+) too\?$/,(m,a)=>"Pindahkan juga ke "+(window.pkT?pkT(a):a)+"?"],[/^Move all (\d+)$/,"Pindahkan $1"],[/^Moved (\d+) to (.+)$/,(m,n,a)=>n+" dipindah ke "+(window.pkT?pkT(a):a)],[/^Moved (\d+) · (\d+) failed\. Try again\.$/,"$1 dipindah · $2 gagal. Coba lagi."],[/^(\d+) rows$/,"$1 baris"],[/^⚠ In Pocket but not in this statement \((\d+)\)$/,"⚠ Ada di Pocket tapi tidak ada di mutasi ($1)"],[/^(\d+) rows · $/,"$1 baris · "],[/^(.+ · )?(\d+) rows · $/,(m,a,n)=>(a||"")+n+" baris · "],[/^(\d+) not in Pocket yet$/,"$1 belum ada di Pocket"],[/^all in Pocket ✓$/,"semua sudah ada di Pocket ✓"],[/^Already in Pocket \((\d+)\)$/,"Sudah ada di Pocket ($1)"],[/^(\s*·\s*)yesterday$/,"$1kemarin"],[/^(\d+) items · cheapest (Rp [\d.]+) at (.+)$/,"$1 barang · termurah $2 di $3"],[/^(\d+) items$/,"$1 barang"],[/^has been on hold for (\d+) days\. Check your (.+) statement: did it go through or come back\?$/,"sudah ditahan $1 hari. Cek mutasi $2: jadi ditagih atau uangnya balik?"],[/^(\s*)no-spend days? this period$/,"$1hari tanpa belanja di periode ini"],[/^Moved (.+) to (Home|Activity|Insights|Wallets)$/,(m,a,b)=>(window.pkT?pkT(a):a)+" dipindah ke "+({Home:"Beranda",Activity:"Aktivitas",Insights:"Analisis",Wallets:"Dompet"})[b]],[/^(\d+) of (\d+) shown$/,"$1 dari $2 tampil"],[/^(\d+) orders?( · saved (Rp [\d.]+) with promos)?$/,(m,n,a,r)=>n+" pesanan"+(a?" · hemat "+r+" dari promo":"")],[/^Looks like you already saved (.+) · (Rp [\d.]+) on (.+)\. Tap Save again to keep both\.$/,(m,a,b,c)=>"Sepertinya "+a+" · "+b+" sudah dicatat tanggal "+c+". Tekan Simpan lagi kalau memang dua kali."],[/^Next time “(.+)” goes to (.+)$/,(m,a,b)=>"Berikutnya “"+a+"” masuk ke "+(window.pkT?window.pkT(b):b)],[/^(\s*·\s*)(Added|Ticked|Unticked|Removed)$/,(m,a,b)=>a+({Added:"Ditambah",Ticked:"Dicentang",Unticked:"Batal centang",Removed:"Dihapus"})[b]],[/^came up (\d+) months in a row\. Add it to Bills\?$/,(m,c)=>"muncul "+c+" bulan berturut-turut. Jadikan tagihan?"],[/^\+(\d+) no price$/,(m,n)=>"+"+n+" tanpa harga"],[/^yesterday (\d\d:\d\d)$/,(m,t)=>"kemarin "+t],[/^(.+) · (Rp [\d.]+) came up (\d+) months in a row\. Add it to Bills\?$/,(m,a,b,c)=>a+" · "+b+" muncul "+c+" bulan berturut-turut. Jadikan tagihan?"],[/^ · (Rp [\d.]+) came up (\d+) months in a row\. Add it to Bills\?$/,(m,b,c)=>" · "+b+" muncul "+c+" bulan berturut-turut. Jadikan tagihan?"],[/^Added (.+) to your list$/,(m,a)=>a+" masuk ke daftar"],[/^Added (.+) to Bills · every (.+)$/,(m,a,b)=>a+" masuk ke Tagihan · tiap "+b],[/^Add (.+) to list$/,(m,a)=>"Tambah "+a+" ke daftar"],[/^(\d+) · (Show|Hide)$/,(m,n,a)=>n+" · "+(a==="Show"?"Lihat":"Sembunyikan")],[/^✓ Ticked \((\d+)\)$/,"✓ Dicentang ($1)"],[/^(Hide|Show) · cleared tomorrow$/,(m,a)=>(a==="Hide"?"Sembunyikan":"Lihat")+" · hilang besok"],[/^🗑 Recently deleted \((\d+)\)$/,"🗑 Baru dihapus ($1)"],[/^Restored (.+)$/,"$1 dipulihkan"],[/^(\d+)× since (.+)$/,"$1× sejak $2"],[/^(.+) · deleted (.+)$/,"$1 · dihapus $2"],[/^Item updated: (.+)$/,"Barang diubah: $1"],[/^Edit (.+)$/,"Ubah $1"],[/^Cleared prices for (.+)$/,"Harga $1 dihapus"],[/^Removed (.+) at (.+)$/,"$1 di $2 dihapus"],[/^Remove (.+) price$/,"Hapus harga $1"],[/^Marked not paid: (.+)$/,"Ditandai belum dibayar: $1"],[/^v(\d+) is ready\. Tap again to update\.$/,"v$1 sudah siap. Ketuk lagi untuk update."],[/^⚠️ Up (Rp [\d.]+) \(was (Rp [\d.]+)\)$/,"⚠️ Naik $1 (dulu $2)"],[/^(.+) costs more: (Rp [\d.]+), up (Rp [\d.]+) from (Rp [\d.]+)\. Tap to hide\.$/,"$1 naik jadi $2, lebih mahal $3 dari $4. Ketuk untuk sembunyikan."],[/^Moved (.+) to (.+)$/,"$1 dipindah ke $2"],[/^Already in that wallet: (.+)$/,"Sudah di wallet itu: $1"],[/^(Rp [\d.]+) · move from (.+) · tap Save to update$/,"$1 · pindah dari $2 · ketuk Simpan untuk ubah"],[/^⏰ Target was (.+) ·$/,"⏰ Target $1 lewat · kurang"],[/^still to go$/,""],[/^📅 By (.+) · save$/,"📅 Sampai $1 · nabung"],[/^a month for (\d+) months?$/,"per bulan selama $1 bulan"],[/^📅 By (.+) · save (Rp [\d.]+) a month for (\d+) months?$/,"📅 Sampai $1 · nabung $2 per bulan selama $3 bulan"],[/^⏰ Target was (.+) · (Rp [\d.]+) still to go$/,"⏰ Target $1 lewat · kurang $2"],[/^(.+) vs last period$/,"$1 dibanding periode lalu"],[/^(\d+) days without (.+)$/,"$1 hari tanpa $2"],[/^(.+) under (Rp [\d.]+)$/,"$1 di bawah $2"],[/^(\d+) of (\d+) days$/,"$1 dari $2 hari"],[/^Done! (\d+) days$/,"Berhasil! $1 hari"],[/^Broken on (.+)$/,"Gagal pada $1"],[/^Challenge started: (.+)$/,"Tantangan dimulai: $1"],[/^⭐ (\d+) challenges? done$/,"⭐ $1 tantangan berhasil"],[/^(.+) vs week before$/,"$1 dibanding minggu sebelumnya"],[/^A bit more than the week before\. Worth a look at (.+)\.$/,"Sedikit lebih banyak dari minggu sebelumnya. Coba cek $1."],[/^Pocket · (.+)$/,"Pocket · $1"],[/^(\d+) receipts found\. Check each line, then tap Save\.$/,"$1 struk ketemu. Cek tiap baris, lalu ketuk Simpan."],[/^Already spent (Rp [\d.]+) · ≈ (Rp [\d.]+) a day for (\d+) days$/,"Sudah terpakai $1 · ≈ $2 per hari selama $3 hari"],[/^Already spent (Rp [\d.]+) · nothing left for the other days$/,"Sudah terpakai $1 · tidak ada sisa untuk hari lain"],[/^(\d+) left this period, saved by themselves on their day$/,"$1 lagi periode ini, tercatat otomatis di harinya"],[/^≈ (Rp [\d.]+) a day for (\d+) days$/,"≈ $1 per hari selama $2 hari"],[/^Done\. (Rp [\d.]+) left for daily life$/,"Beres. $1 untuk sehari-hari"],[/^(Rp [\d.]+) in (.+)$/,"$1 di $2"],[/^Event started: everything you add now goes to (.+)$/,"Acara dimulai: semua yang kamu catat sekarang masuk ke $1"],[/^New entries now go to (.+)$/,"Catatan baru sekarang masuk ke $1"],[/^Stopped adding to (.+)$/,"Berhenti menambah ke $1"],[/^Removed from (.+)$/,"Dihapus dari $1"],[/^New entries go to (.+)$/,"Catatan baru masuk ke $1"],[/^(\d+) items?$/,"$1 item"],[/^Filled (\d+) from your last (\d+) months?\. Check them, then Save budgets\.$/,"$1 diisi dari $2 bulan terakhir. Cek dulu, lalu Simpan budget."],[/^Show balance of (.+)$/,"Tampilkan saldo $1"],[/^Hide balance of (.+)$/,"Sembunyikan saldo $1"],
[/^Spent (Rp [\d.]+)\nof (Rp [\d.]+)( salary)?(\nIn (Rp [\d.]+))?$/,function(m,a,b,sal,c,d){return "Terpakai "+a+"\ndari "+(sal?"gaji ":"")+b+(d?"\nMasuk "+d:"")}],
[/^(\d+) of (\d+) items? have a price there$/,"$1 dari $2 barang ada harganya di sana"],
[/^Idle (\d+) days$/,"Nganggur $1 hari"],[/^⚠ Already saved: (.+)\. Save again only if it's a new one\.$/,"⚠ Sudah tercatat: $1. Simpan lagi hanya kalau ini transaksi baru."],
[/^Every (\d+)\w* of the month$/,"Setiap tanggal $1"],
[/^renews in (\d+) days$/,"diperpanjang $1 hari lagi"],[/^(\d+) no-spend days? this period$/,"$1 hari tanpa belanja periode ini"],
[/^🎟 Promo savings this period: (.+)$/,"🎟 Hemat dari promo periode ini: $1"],
[/^(\d+) days waiting$/,"$1 hari menunggu"],[/^Est\. (.+)$/,"Perkiraan $1"],
[/^(\d+) items?$/,"$1 barang"],
[/^(\d+) days left$/,"$1 hari lagi"],[/^(\d+) days? late$/,"telat $1 hari"],[/^Free: (.+)$/,"Bebas: $1"],
[/^Total in (\d+) wallets?$/,"Total di $1 rekening"],
[/^(\d+) items?(?: · (\d+) ticked)?$/,function(m,a,b){return a+" barang"+(b?" · "+b+" dicentang":"")}],
[/^(\d+) days left in this period$/,"Sisa $1 hari di periode ini"],
[/^Last time · (Rp [\d.]+)$/,"Seperti terakhir · $1"],
[/^Copied: (.+)$/,"Disalin: $1"],
[/^Good (morning|afternoon|evening|night)(, (.+))? (.+)$/,function(m,w,_,n,e){var t={morning:"Pagi",afternoon:"Siang",evening:"Sore",night:"Malam"}[w];return t+(n?", "+n:"")+"! "+e}],
[/^Nothing here for (.+) yet\. Type your first one, like “lunch 25k”\.$/,"Belum ada catatan di $1. Yuk catat yang pertama, misalnya “makan siang 25k”."],
[/^Saved · (Rp [\d.]+)(.*)$/,"Sip, tercatat · $1$2"],
[/^Updated · (Rp [\d.]+)$/,"Beres, sudah diubah · $1"],
[/^(.+) is over its limit: (Rp [\d.]+) of (Rp [\d.]+) \((Rp [\d.]+) over\)\.$/,function(m,a,b,c,d){return tr(a)+" sudah lewat batas: "+b+" dari "+c+" (lebih "+d+")."}],
[/^(.+) has used (\d+)% of its limit: (Rp [\d.]+) left of (Rp [\d.]+)\. Time to slow down\.$/,function(m,a,b,c,d){return tr(a)+" sudah terpakai "+b+"% dari batas: sisa "+c+" dari "+d+". Waktunya ngerem."}],
[/^Over your monthly budget: (Rp [\d.]+) of (Rp [\d.]+)\.$/,"Budget bulanan terlewati: $1 dari $2."],
[/^You've used (\d+)% of your monthly budget\. (Rp [\d.]+) left\.$/,"Budget bulanan sudah terpakai $1%. Sisa $2."],
[/^\+(\d+) more · see Activity for each entry$/,"+$1 lagi · lihat Aktivitas untuk tiap catatan"],
[/^on hold · (.+)$/,function(m,a){return "tertahan · "+tr(a)}],
[/^(.+) (Rp [\d.]+) has been on hold for (\d+) days(?: \(\+(\d+) more\))?\. Tap to mark it cleared\.$/,function(m,a,b,c,d){return a+" "+b+" sudah tertahan "+c+" hari"+(d?" (+"+d+" lagi)":"")+". Ketuk untuk menandai selesai."}],
[/^Updated (.+)$/,"Diperbarui $1"],
[/^Removed (.+)$/,"Dihapus $1"],
[/^(\d+) entr(?:y|ies) ·$/,"$1 catatan ·"],
[/^Default · (\d+) entr(?:y|ies) ·$/,"Utama · $1 catatan ·"],
[/^Target (Rp [\d.]+)$/,"Target $1"],
[/^(Rp [\d.]+) of (Rp [\d.]+) · (\d+)%$/,"$1 dari $2 · $3%"],
[/^Balance of (.+)$/,"Saldo $1"],
[/^Follows the balance of (.+)$/,"Mengikuti saldo $1"],
[/^Now follows (.+)$/,"Sekarang mengikuti $1"],
[/^(.+) · by (.+)$/,function(m,a,b){return a+" · dibayar "+b}],
[/^From (.+)$/,"Dari $1"],
[/^(Rp [\d.]+) spent of (Rp [\d.]+) salary$/,"$1 terpakai dari gaji $2"],
[/^(\d+)% of your salary used this month\.$/,"$1% gaji terpakai bulan ini."],
[/^(.+) · (Rp [\d.]+) left from income$/,function(m,a,b){return inner(a)+" · "+b+" sisa dari pemasukan"}],
[/^✓ Saved · (\d+) names?$/,"✓ Tersimpan · $1 nama"],[/^(\d+) names? saved$/,"$1 nama tersimpan"],
[/^(.+) still owes you (Rp [\d.]+) · (\d+) days$/,"$1 belum bayar $2 · sudah $3 hari"],
[/^Debt · not spending( · .+)?$/,"Utang · bukan pengeluaran$1"],
[/^(.+) paid you back$/,"$1 sudah bayar ke kamu"],
[/^You paid (.+) back$/,"Kamu sudah bayar ke $1"],
[/^(.+) owes you( · .+)?$/,"$1 utang ke kamu$2"],
[/^You owe (.+?)( · .+)?$/,"Kamu utang ke $1$2"],
[/^(paid in full · )?debt · not counted as spending( · .+)?$/,function(m,f,w){return (f?"lunas · ":"")+"utang · tidak dihitung pengeluaran"+(w||"")}],
[/^Paid first \((.+) owes me\)$/,"Aku bayarin dulu ($1 utang ke aku)"],
[/^Saved, but couldn't record who owes you\. Add it in Debts\.$/,"Tersimpan, tapi utangnya gagal dicatat. Tambahkan di Utang piutang."],
[/^Your share (Rp [\d.]+) \(fees and discounts already split\)$/,"Bagianmu $1 (ongkir dan diskon sudah dibagi)"],
[/^Your items (Rp [\d.]+)(?: ([+−]) your share of (fees|discounts) (Rp [\d.]+))? = (Rp [\d.]+)$/,function(m,a,sg,k,b,c){return "Barangmu "+a+(sg?" "+sg+" bagianmu dari "+(k==="fees"?"biaya ":"diskon ")+b:"")+" = "+c}],
[/^change from (Rp [\d.]+) · tap Save to update$/,"ubah dari $1 · ketuk Simpan untuk memperbarui"],
[/^(Rp [\d.]+) · (.+) · tap Save to delete$/,"$1 · $2 · ketuk Simpan untuk menghapus"],
[/^“(.+)” needs the new amount, e\.g\. jadi 5k$/,"“$1” belum ada jumlah barunya, mis. jadi 5k"],
[/^Updated · (.+) · (Rp [\d.]+)$/,"Diperbarui · $1 · $2"],
[/^Deleted (.+)$/,"$1 dihapus"],
[/^money back · lowers spending · (.+)$/,function(m,a){return "uang kembali · mengurangi pengeluaran · "+inner(a)}],
[/^Updated · (Rp [\d.]+) · (.+)$/,"Diperbarui · $1 · $2"],
[/^At this pace by (.+)$/,"Dengan pola ini s.d. $1"],
[/^(\d+) expenses?$/,"$1 pengeluaran"],
[/^Any fee for (.+) → (.+)\?$/,"Ada biaya untuk $1 → $2?"],
[/^Saved fee · (Rp [\d.]+)$/,"Biaya tersimpan · $1"],
[/^\+ fee (Rp [\d.]+)$/,"+ biaya $1"],
[/^Fee (.+) → (.+)$/,"Biaya $1 → $2"],
[/^Moved (Rp [\d.]+) · (.+?)( \+ fee (Rp [\d.]+))?$/,function(m,a,b,c,d){return "Dipindah "+a+" · "+b+(d?" + biaya "+d:"")}],
[/^Average of past months: (Rp [\d.]+)\. This month so far: (Rp [\d.]+)\.$/,"Rata-rata bulan sebelumnya: $1. Bulan ini sejauh ini: $2."],
[/^Saved (Rp [\d.]+) into (.+)$/,"Tersimpan $1 ke $2"],
[/^due in (\d+) days$/,"jatuh tempo $1 hari lagi"],
[/^(.+) is at (Rp [\d.]+), about ([\d,]+)× your usual pace\.$/,function(m,a,b,c){return inner(a)+" sudah "+b+", sekitar "+c+"× dari biasanya."}],
[/^(.+) recap$/,"Rekap $1"],
[/^Biggest day: (.+), (Rp [\d.]+)$/,"Hari terboros: $1, $2"],
[/^Biggest expense: (.+), (Rp [\d.]+)$/,"Pengeluaran terbesar: $1, $2"],
[/^Daily average: (Rp [\d.]+)$/,"Rata-rata harian: $1"],
[/^✓ Saved: (.+)$/,"✓ Tersimpan: $1"],
[/^e\.g\. (.+)$/,"mis. $1"],
[/^(\d+)(?:st|nd|rd|th)$/,"Tgl $1"],
[/^The (\d+)(?:st|nd|rd|th)$/,"Tanggal $1"],
[/^Cut-off: (\d+)(?:st|nd|rd|th)$/,"Cut-off: tgl $1"],
[/^Every (\d+)(?:st|nd|rd|th)(?: · next (.+))?$/,function(m,d,n){return "Setiap tgl "+d+(n?" · berikutnya "+n:"")}],
[/^Cut-off set to the (\d+)(?:st|nd|rd|th)(.*)$/,"Cut-off diatur ke tanggal $1$2"],
[/^Now every (\d+)(?:st|nd|rd|th)(.*)$/,"Sekarang setiap tgl $1$2"],
[/^(Rp [\d.]+) of (Rp [\d.]+) spent(?: · (Rp [\d.]+) in)?$/,function(m,a,b,c){return a+" dari "+b+" terpakai"+(c?" · "+c+" masuk":"")}],
[/^(Rp [\d.]+) spent of (Rp [\d.]+) in$/,"$1 terpakai dari $2 pemasukan"],
[/^a day for the next (\d+) days?\.$/,"per hari selama $1 hari ke depan."],
[/^You're$/,"Kamu sudah"],[/^over\. Time to slow down\.$/,"lewat. Saatnya mengerem."],
[/^(\d+)% of your income used this month\.$/,"$1% pemasukan terpakai bulan ini."],
[/^(\d+)% of the budget used this month\.$/,"$1% budget terpakai bulan ini."],
[/^How (.+) went$/,"Rekap $1"],
[/^Your last period ended on (.+?)\. Here's how it went\.$/,"Periode terakhirmu berakhir $1. Begini hasilnya."],
[/^Transactions · (.+)$/,"Transaksi · $1"],
[/^Forecast to (.+)$/,"Perkiraan s.d. $1"],
[/^Biggest day: (Rp [\d.]+) on (.+)$/,"Hari terboros: $1 pada $2"],
[/^(Rp [\d.]+)\/day$/,"$1/hari"],
[/^(\d+) entries$/,"$1 catatan"],[/^(\d+) entry$/,"$1 catatan"],
[/^Default · (\d+) entr(?:y|ies)$/,"Utama · $1 catatan"],
[/^Savings · kept aside, not for spending$/,"Tabungan · disisihkan, bukan untuk belanja"],
[/^(.+) \(savings\)$/,"$1 (tabungan)"],
[/^(.+) \(savings, kept aside\)$/,"$1 (tabungan, disisihkan)"],
[/^(Rp [\d.]+) spent this month$/,"$1 terpakai bulan ini"],
[/^(Rp [\d.]+) (over|left) of (Rp [\d.]+)$/,function(m,a,k,b){return a+(k==="over"?" lewat":" sisa")+" dari "+b}],
[/^Spending by category, last (\d+) periods$/,"Pengeluaran per kategori, $1 periode terakhir"],
[/^(\d+) set$/,"$1 diatur"],[/^(\d+) waiting$/,"$1 menunggu"],
[/^Saved (\d+) entries$/,"Tersimpan $1 catatan"],
[/^Saved (.+) · (Rp [\d.]+)$/,"Sip, $1 · $2 tercatat"],
[/^Default wallet: (.+)$/,"Dompet utama: $1"],
[/^No expenses in (.+) yet\. Type your first one, like “lunch 25k”\.$/,"Belum ada pengeluaran di $1. Coba ketik yang pertama, misalnya “makan 25k”."],
[/^Add (.+) (Rp [\d.]+) (today|yesterday)$/,function(m,a,b,c){return "Tambah "+a+" "+b+(c==="today"?" hari ini":" kemarin")}],
[/^You spent about the same as (.+)\.$/,"Pengeluaranmu kurang lebih sama dengan $1."],
[/^You spent$/,"Pengeluaranmu"],[/^(\d+)% less$/,"$1% lebih sedikit"],[/^(\d+)% more$/,"$1% lebih banyak"],
[/^than (.+?)\.( Nice\.)?$/,function(m,a,n){return "dibanding "+a+"."+(n?" Mantap.":"")}],
[/^less than Pocket\. It will be saved as unrecorded spending today\. What was it probably\?$/,"lebih sedikit dari catatan Pocket. Selisihnya dicatat sebagai pengeluaran tak tercatat hari ini. Kira-kira untuk apa?"],
[/^more than Pocket\. It will be saved as unrecorded money in today\.$/,"lebih banyak dari catatan Pocket. Selisihnya dicatat sebagai uang masuk tak tercatat hari ini."],
[/^“(.+)” needs an amount, e\.g\. (\S+)$/,"“$1” belum ada jumlahnya, mis. $2"],
[/^Payment recorded · (.+)$/,"Pembayaran dicatat · $1"],
[/^Moved (\d+) entries from this phone to your Google Sheet$/,"$1 catatan dipindah dari HP ini ke Google Sheet-mu"],
[/^Everything is synced\. (.*)$/,"Semua sudah tersinkron. $1"]
];
var F=[
["spent this month","terpakai bulan ini"],["this month","bulan ini"],["last period","periode lalu"],
[" · next "," · berikutnya "],["they owe ","dia utang "],[" owes you "," utang ke kamu "],
["Biggest day: ","Hari terboros: "],[" per day"," per hari"],[" yet. Type your first one"," belum ada. Ketik yang pertama"]
];
var MF={January:"Januari",February:"Februari",March:"Maret",June:"Juni",July:"Juli",August:"Agustus",October:"Oktober",December:"Desember"};
var MS={May:"Mei",Aug:"Agu",Oct:"Okt",Dec:"Des"};
var WD={Mon:"Sen",Tue:"Sel",Wed:"Rab",Thu:"Kam",Fri:"Jum",Sat:"Sab",Sun:"Min"};
function dates(s){
  s=s.replace(/\b(January|February|March|June|July|August|October|December)\b/g,function(m){return MF[m]}).replace(/\bMay (\d{4})\b/g,"Mei $1");
  s=s.replace(/\b(\d{1,2}) (May|Aug|Oct|Dec)\b/g,function(m,d,mo){return d+" "+MS[mo]});
  s=s.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun), /g,function(m,w){return WD[w]+", "});
  return s}
function inner(t){if(D.hasOwnProperty(t))return D[t];for(var i=0;i<P.length;i++)if(P[i][0].test(t))return t.replace(P[i][0],P[i][1]);return t}
function tr(s){
  var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),t=m[2];
  if(!t||!/[A-Za-z]/.test(t))return s;
  var r=D.hasOwnProperty(t)?D[t]:null;
  if(r==null)for(var i=0;i<P.length;i++){if(P[i][0].test(t)){if(P[i][1]!=null)r=t.replace(P[i][0],P[i][1]);break}}
  if(r==null&&t.indexOf(" · ")>0){var ps=t.split(" · "),ch=false;for(var q=0;q<ps.length;q++){var u=inner(ps[q]);if(u!==ps[q]){ps[q]=u;ch=true}}if(ch)r=ps.join(" · ")}
  if(r==null){r=t;for(var j=0;j<F.length;j++)if(r.indexOf(F[j][0])>=0)r=r.split(F[j][0]).join(F[j][1])}
  r=dates(r);
  return r===t?s:m[1]+r+m[3]}
window.pkT=tr;
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1};
var ATTR=["placeholder","aria-label","title"];
function doEl(el){for(var i=0;i<ATTR.length;i++){var v=el.getAttribute(ATTR[i]);if(v){var n=tr(v);if(n!==v)el.setAttribute(ATTR[i],n)}}}
function walk(root){
  if(root.nodeType===3){var p=root.parentNode;if(p&&!SKIP[p.nodeName]&&!(p.closest&&p.closest("[data-noi18n]"))){var n=tr(root.nodeValue);if(n!==root.nodeValue)root.nodeValue=n}return}
  if(root.nodeType!==1||SKIP[root.nodeName]&&root.nodeName!=="INPUT"&&root.nodeName!=="TEXTAREA")return;
  if(root.closest&&root.closest("[data-noi18n]"))return;
  doEl(root);
  var els=root.querySelectorAll("[placeholder],[aria-label],[title]");for(var i=0;i<els.length;i++)doEl(els[i]);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),x,list=[];while(x=w.nextNode())list.push(x);
  for(var k=0;k<list.length;k++)walk(list[k])}
function start(){
  walk(document.body);
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var mu=ms[i];
    if(mu.type==="characterData")walk(mu.target);
    else if(mu.type==="attributes")doEl(mu.target);
    else for(var j=0;j<mu.addedNodes.length;j++)walk(mu.addedNodes[j])}})
  .observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
