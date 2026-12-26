// Seasonal + country themes. All content and dates live in _data/themes.yml.
// Loaded in <head> before the page paints, so there is no flash of the wrong theme.
(function () {
  'use strict';
  var DATA = {"force":"","groups":{"gulf":["AE","SA","QA","KW","BH","OM"],"ramadan":["AE","SA","QA","KW","BH","OM","JO","IQ","EG","MA","DZ","TN","LY","PK","BD","MY","ID","BN","MV","TR"],"no_christmas":["SA","KW","QA","BH","OM","IQ","DZ","TN","LY","MA","PK","BD","MV","BN","TR","AF","IR","YE","SO","MR"],"diwali":["IN","AE","NP","LK","SG","MY","MU","FJ","TT","GY","SR"],"lunar":["CN","TW","HK","MO","SG","MY","VN","KR","ID"],"halloween":["US","CA","GB","IE","AU","NZ"]},"events":[{"theme":"national","from":"01-26","to":"01-26","countries":["IN"],"label":"Happy Republic Day","colors":{"a":"#ff9f45","b":"#ffffff","c":"#5fd08a","bg":"#0b2a5b","bg2":"#174a8c","d":"#174a8c"}},{"theme":"national","from":"08-14","to":"08-15","countries":["IN"],"label":"Happy Independence Day","colors":{"a":"#ff9f45","b":"#ffffff","c":"#5fd08a","bg":"#0b2a5b","bg2":"#174a8c","d":"#174a8c"}},{"theme":"kerala","from":"10-31","to":"11-02","countries":["IN","AE"],"label":"Happy Kerala Piravi","native":["കേരളപ്പിറവി ആശംസകൾ","ml"]},{"theme":"national","from":"11-03","to":"11-03","countries":["AE"],"label":"Happy UAE Flag Day","colors":{"a":"#ffffff","b":"#ff5a5f","c":"#4cc98a","bg":"#0c3b2a","bg2":"#14593f","d":"#14593f"}},{"theme":"national","from":"12-02","to":"12-03","countries":["AE"],"label":"Happy Eid Al Etihad","native":["عيد الاتحاد","ar"],"colors":{"a":"#ffffff","b":"#ff5a5f","c":"#4cc98a","bg":"#0c3b2a","bg2":"#14593f","d":"#14593f"}},{"theme":"national","from":"09-23","to":"09-23","countries":["SA"],"label":"Happy National Day","colors":{"a":"#ffffff","b":"#8fe0b0","c":"#d9f5e4","bg":"#04452b","bg2":"#0a6a43","d":"#0a6a43"}},{"theme":"national","from":"12-18","to":"12-18","countries":["QA"],"label":"Happy National Day","colors":{"a":"#ffffff","b":"#e7a3b8","c":"#f6dfe6","bg":"#5a0f2c","bg2":"#8a1a45","d":"#8a1a45"}},{"theme":"national","from":"07-02","to":"07-04","countries":["US"],"label":"Happy Fourth of July","colors":{"a":"#ffffff","b":"#ff6b6f","c":"#8fb8ff","bg":"#122a5c","bg2":"#1f4696","d":"#1f4696"}},{"theme":"national","from":"07-01","to":"07-01","countries":["CA"],"label":"Happy Canada Day","colors":{"a":"#ffffff","b":"#ff8a8d","c":"#ffd6d7","bg":"#7d1118","bg2":"#ad1c25","d":"#ad1c25"}},{"theme":"national","from":"08-09","to":"08-09","countries":["SG"],"label":"Happy National Day","colors":{"a":"#ffffff","b":"#ff8a8d","c":"#ffd6d7","bg":"#7d1118","bg2":"#ad1c25","d":"#ad1c25"}},{"theme":"eid","hijri":{"from":"10-01","to":"10-03"},"countries":["ramadan","IN","SG"]},{"theme":"eid","hijri":{"from":"12-10","to":"12-12"},"countries":["ramadan","IN","SG"]},{"theme":"ramadan","hijri":{"from":"09-01","to":"09-30"},"countries":["ramadan"]},{"theme":"diwali","dates":["2026-11-08","2027-10-29","2028-10-17","2029-11-05","2030-10-26"],"before":3,"after":1,"countries":["diwali"]},{"theme":"onam","dates":["2026-08-26","2027-09-12","2028-09-01","2029-08-22","2030-09-09"],"before":9,"after":2,"countries":["IN","AE"]},{"theme":"holi","dates":["2027-03-22","2028-03-11","2029-03-01","2030-03-20"],"before":1,"after":1,"countries":["IN","NP"]},{"theme":"vishu","from":"04-13","to":"04-15","countries":["IN","AE"]},{"theme":"lunar","dates":["2027-02-06","2028-01-26","2029-02-13","2030-02-03"],"before":2,"after":14,"countries":["lunar"]},{"theme":"spring","dates":["2027-03-28","2028-04-16","2029-04-01","2030-04-21"],"before":0,"after":1,"countries":["GB","IE","IN"],"label":"Happy Easter"},{"theme":"st-patrick","from":"03-15","to":"03-17","countries":["IE","GB","US","CA"]},{"theme":"halloween","from":"10-24","to":"10-31","countries":["halloween"]},{"theme":"bonfire","from":"11-01","to":"11-05","countries":["GB"]},{"theme":"remembrance","from":"11-08","to":"11-11","countries":["GB","CA","AU"]},{"theme":"thanksgiving","weekday":{"month":11,"day":4,"nth":4},"before":3,"after":0,"countries":["US"]},{"theme":"valentine","from":"02-11","to":"02-14","except":["no_christmas"]},{"theme":"xmas","from":"12-01","to":"12-26","except":["no_christmas"]},{"theme":"festive","from":"12-18","to":"12-26"},{"theme":"newyear","from":"12-27","to":"01-05"},{"theme":"spring","from":"03-08","to":"03-08","label":"International Women's Day","title":["Here's to the women","building what's next."],"text":"Today we celebrate the women who design, build, lead and care, in our teams and in yours."},{"theme":"earth","from":"04-22","to":"04-22"}],"climates":{"north":["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"],"south":["summer","summer","autumn","autumn","autumn","winter","winter","winter","spring","spring","spring","summer"],"kerala":["kerala","kerala","summer","summer","summer","monsoon","monsoon","monsoon","monsoon","monsoon","kerala","kerala"],"south_asia":["winter","winter","spring","summer","summer","monsoon","monsoon","monsoon","monsoon","autumn","autumn","winter"],"gulf":["dunes","dunes","dunes","dunes","summer","summer","summer","summer","summer","summer","dunes","dunes"],"rain_mid_year":["summer","summer","summer","summer","monsoon","monsoon","monsoon","monsoon","monsoon","monsoon","summer","summer"],"rain_year_end":["monsoon","monsoon","summer","summer","summer","summer","summer","summer","summer","summer","monsoon","monsoon"],"rain_twice":["summer","summer","monsoon","monsoon","monsoon","summer","summer","summer","summer","monsoon","monsoon","monsoon"],"unknown":["default","default","default","default","default","default","default","default","default","default","default","default"]},"climate_countries":{"kerala":["IN"],"south":["AU","NZ","ZA","AR","CL","UY","PY","BR","BO","NA","BW","ZW","ZM","MZ","MG","LS","SZ","MW","RE","MU","NC","NF","FK"],"south_asia":["BD","NP","BT"],"gulf":["AE","SA","QA","KW","BH","OM","YE"],"rain_mid_year":["LK","MV","MM","TH","VN","KH","LA","PH","NG","GH","CI","SN","GM","SL","LR","TG","BJ","CM","CO","VE","PA","CR","NI","HN","SV","GT","BZ","JM","TT","BB","LC","GD","VC","DO","HT","CU","PR","ET"],"rain_year_end":["SG","MY","ID","BN","TL","PG","FJ","WS","TO","SB","VU","SC","AO","PE","EC","CD"],"rain_twice":["KE","TZ","UG","RW","BI","SO","GA","CG"]},"greetings":{"ml":{"welcome":"സ്വാഗതം","xmas":"ക്രിസ്മസ് ആശംസകൾ","newyear":"പുതുവത്സര ആശംസകൾ","countries":["IN"]},"ar":{"welcome":"أهلاً وسهلاً","xmas":"عيد ميلاد مجيد","newyear":"سنة جديدة سعيدة","countries":["AE","SA","QA","KW","BH","OM","YE","JO","IQ","LB","SY","PS","EG","LY","TN","DZ","MA","SD","MR"]},"fr":{"welcome":"Bienvenue","xmas":"Joyeux Noël","newyear":"Bonne année","countries":["FR","MC","SN","CI","BJ","TG","GA","CG","CD","ML","BF","NE","GN","HT","NC","PF","GP","MQ","RE"]},"de":{"welcome":"Willkommen","xmas":"Frohe Weihnachten","newyear":"Frohes neues Jahr","countries":["DE","AT","CH","LI"]},"es":{"welcome":"Bienvenidos","xmas":"Feliz Navidad","newyear":"Feliz Año Nuevo","countries":["ES","MX","AR","CO","CL","PE","VE","EC","GT","CU","BO","DO","HN","PY","SV","NI","CR","PA","UY","PR"]},"pt":{"welcome":"Bem-vindos","xmas":"Feliz Natal","newyear":"Feliz Ano Novo","countries":["PT","BR","AO","MZ","CV"]},"it":{"welcome":"Benvenuti","xmas":"Buon Natale","newyear":"Buon anno","countries":["IT","SM","VA"]},"nl":{"welcome":"Welkom","xmas":"Vrolijk kerstfeest","newyear":"Gelukkig nieuwjaar","countries":["NL","BE","SR"]},"pl":{"welcome":"Witamy","xmas":"Wesołych Świąt","newyear":"Szczęśliwego Nowego Roku","countries":["PL"]},"sv":{"welcome":"Välkommen","xmas":"God jul","newyear":"Gott nytt år","countries":["SE"]},"da":{"welcome":"Velkommen","xmas":"Glædelig jul","newyear":"Godt nytår","countries":["DK"]},"nb":{"welcome":"Velkommen","xmas":"God jul","newyear":"Godt nytt år","countries":["NO"]},"fi":{"welcome":"Tervetuloa","xmas":"Hyvää joulua","newyear":"Hyvää uutta vuotta","countries":["FI"]},"el":{"welcome":"Καλώς ήρθατε","xmas":"Καλά Χριστούγεννα","newyear":"Καλή χρονιά","countries":["GR","CY"]},"cs":{"welcome":"Vítejte","xmas":"Veselé Vánoce","newyear":"Šťastný nový rok","countries":["CZ"]},"hu":{"welcome":"Üdvözöljük","xmas":"Boldog karácsonyt","newyear":"Boldog új évet","countries":["HU"]},"ro":{"welcome":"Bine ați venit","xmas":"Crăciun fericit","newyear":"La mulți ani","countries":["RO","MD"]},"tr":{"welcome":"Hoş geldiniz","newyear":"Mutlu yıllar","countries":["TR"]},"uk":{"welcome":"Ласкаво просимо","xmas":"З Різдвом","newyear":"З Новим роком","countries":["UA"]},"ru":{"welcome":"Добро пожаловать","newyear":"С Новым годом","countries":["RU","BY"]},"he":{"welcome":"ברוכים הבאים","countries":["IL"]},"fa":{"welcome":"خوش آمدید","countries":["IR"]},"ur":{"welcome":"خوش آمدید","newyear":"نیا سال مبارک","countries":["PK"]},"bn":{"welcome":"স্বাগতম","countries":["BD"]},"ne":{"welcome":"स्वागत छ","countries":["NP"]},"si":{"welcome":"ආයුබෝවන්","countries":["LK"]},"zh-Hans":{"welcome":"欢迎","xmas":"圣诞快乐","newyear":"新年快乐","countries":["CN"]},"zh-Hant":{"welcome":"歡迎","xmas":"聖誕快樂","newyear":"新年快樂","countries":["TW","HK","MO"]},"ja":{"welcome":"ようこそ","xmas":"メリークリスマス","countries":["JP"]},"ko":{"welcome":"환영합니다","xmas":"메리 크리스마스","newyear":"새해 복 많이 받으세요","countries":["KR"]},"th":{"welcome":"ยินดีต้อนรับ","xmas":"สุขสันต์วันคริสต์มาส","newyear":"สวัสดีปีใหม่","countries":["TH"]},"vi":{"welcome":"Chào mừng","xmas":"Giáng sinh vui vẻ","newyear":"Chúc mừng năm mới","countries":["VN"]},"id":{"welcome":"Selamat datang","xmas":"Selamat Natal","newyear":"Selamat Tahun Baru","countries":["ID"]},"ms":{"welcome":"Selamat datang","xmas":"Selamat Hari Krismas","newyear":"Selamat Tahun Baru","countries":["MY","BN"]},"fil":{"welcome":"Maligayang pagdating","xmas":"Maligayang Pasko","newyear":"Manigong Bagong Taon","countries":["PH"]},"sw":{"welcome":"Karibu","xmas":"Krismasi Njema","newyear":"Heri ya Mwaka Mpya","countries":["KE","TZ"]}},"themes":{"default":{"bg":"#0a2560","bg2":"#1556d4","a":"#ffc21a","b":"#43d493","c":"#ffffff","d":"#1556d4","label":"","title":["Enterprise software,","built with soul."],"text":"We design and build AI-powered products for healthcare, apparel, safety, scheduling and data, and help teams ship their own.","cta":"Start your project"},"winter":{"bg":"#1b3a63","bg2":"#3d74a3","a":"#bdeaff","b":"#eaf6ff","c":"#6fa8d6","d":"#1d5a8a","label":"Winter","title":["Steady systems","for any climate."],"text":"When the weather turns, your business keeps moving, on enterprise software built to run smoothly all year round.","cta":"Start your project"},"spring":{"bg":"#5a2a78","bg2":"#a03f86","a":"#ffc0d8","b":"#ffe08a","c":"#b7e3a1","d":"#a12d6b","label":"Spring","title":["Fresh ideas,","ready to grow."],"text":"A good season to start something new. We take products from first sketch to production, and stay to help them grow.","cta":"Plant an idea"},"summer":{"bg":"#0a4c86","bg2":"#0f78b8","a":"#ffd23f","b":"#ff8a5c","c":"#9be7ff","d":"#0b62a3","label":"Summer","title":["Bright ideas","for long days."],"text":"From healthcare to apparel ERP, software that keeps your business cool when everything else heats up.","cta":"Start your project"},"autumn":{"bg":"#4a2012","bg2":"#7d3a16","a":"#ffab4a","b":"#e2583e","c":"#f6dfa4","d":"#9a4313","label":"Autumn","title":["Harvest the value","in your data."],"text":"Enterprise software and data engineering built for the long haul, with results you can measure this quarter.","cta":"Start your project"},"monsoon":{"bg":"#0f3f45","bg2":"#17666b","a":"#8ff0d2","b":"#5fc4d9","c":"#e6fff6","d":"#0f6b6b","label":"Monsoon","title":["Come rain or shine,","it just works."],"text":"Dependable software for clinics, factories and growing teams, whatever the weather is doing outside.","cta":"Start your project"},"kerala":{"bg":"#0d4a3a","bg2":"#1f7452","a":"#ffcb52","b":"#9bd67a","c":"#fff8e1","d":"#1d6630","label":"Namaskaram","title":["Made in Kerala,","built for the world."],"text":"Our engineers in Kochi build AI-powered products for clinics, factories and growing businesses across India and beyond.","cta":"Start your project"},"dunes":{"bg":"#4b2417","bg2":"#8a4526","a":"#ffc774","b":"#f08a5d","c":"#ffe9cf","d":"#94431f","label":"Winter in the Gulf","title":["Clear skies.","Ambitious plans."],"text":"The best season for building. We help teams across the Emirates and the wider Gulf turn plans into working software.","cta":"Start your project"},"xmas":{"bg":"#0c1c44","bg2":"#2b4a8c","a":"#ffcf5c","b":"#ff5f5f","c":"#ffffff","d":"#c4212b","label":"Merry Christmas","title":["The best gift?","Software people love."],"text":"Secure, scalable and built with care. Give your customers something worth unwrapping in the new year.","cta":"Start your project"},"newyear":{"bg":"#14123a","bg2":"#2c2670","a":"#ffd166","b":"#ff7fae","c":"#7fe0ff","d":"#4a3fb5","label":"Happy New Year","title":["New year,","new possibilities."],"text":"Put this year's plans in motion with enterprise software that turns resolutions into releases.","cta":"Start fresh"},"festive":{"bg":"#1a2350","bg2":"#33428a","a":"#ffd27a","b":"#a9c4ff","c":"#ffffff","d":"#33428a","label":"Season's greetings","title":["Wrapping up","a year well built."],"text":"Wherever you are in the world, thank you for being part of our year. We look forward to building with you in the next.","cta":"Start your project"},"earth":{"bg":"#0b3b4a","bg2":"#14606b","a":"#a8e06c","b":"#6fd0e0","c":"#f4ffe6","d":"#14606b","label":"Earth Day","title":["Build more.","Waste less."],"text":"Lean software, less paper and better use of resources. Good engineering can be kinder to the planet too.","cta":"Start your project"},"valentine":{"bg":"#5c1030","bg2":"#94204f","a":"#ffb3c6","b":"#ff6f8f","c":"#ffe3ea","d":"#b02252","label":"Happy Valentine's Day","title":["Build something","your users will love."],"text":"Thoughtful design, careful engineering and products people are glad to come back to.","cta":"Start your project"},"st-patrick":{"bg":"#0d4a2b","bg2":"#15723f","a":"#b9ea5a","b":"#ffc94d","c":"#f3ffe0","d":"#177a42","label":"Happy St Patrick's Day","title":["Leave less","to luck."],"text":"Measured pilots, clear metrics and steady delivery, so good results are planned rather than hoped for.","cta":"Start your project"},"holi":{"native":["होली की शुभकामनाएँ","hi"],"bg":"#43197a","bg2":"#7429b8","a":"#ffd43b","b":"#ff6fb1","c":"#3ddbd9","d":"#7429b8","label":"Happy Holi","title":["Bring some colour","to your business."],"text":"Celebrate new beginnings with products that are lively to use and serious about the work.","cta":"Start your project"},"vishu":{"native":["വിഷു ആശംസകൾ","ml"],"bg":"#5a3a00","bg2":"#8a5c00","a":"#ffdb4d","b":"#ffeb9a","c":"#fff8d8","d":"#875800","label":"Vishu Ashamsakal","title":["A golden start","to the year."],"text":"May the first thing you see this year be something wonderful. We would love to help you build it.","cta":"Start fresh"},"onam":{"native":["ഓണാശംസകൾ","ml"],"bg":"#7a240c","bg2":"#a8430f","a":"#ffd24a","b":"#ff9a4d","c":"#fff4cf","d":"#a84600","label":"Happy Onam","title":["A harvest","of great ideas."],"text":"From our home in Kochi to yours: an abundance of products, nurtured with care, for every kind of business.","cta":"Start your project"},"diwali":{"native":["शुभ दीपावली","hi"],"bg":"#2a0a3f","bg2":"#6d1f5e","a":"#ffb636","b":"#ff7f56","c":"#ffe9a8","d":"#8a2372","label":"Happy Diwali","title":["Light up","your business."],"text":"In the festival of lights, we wish you bright ideas and the right tools to bring them to life.","cta":"Start your project"},"ramadan":{"native":["رمضان كريم","ar"],"bg":"#0d2b4d","bg2":"#134a73","a":"#f2cc6b","b":"#7fd1c7","c":"#fdf3d0","d":"#14608a","label":"Ramadan Kareem","title":["Built with patience,","purpose and care."],"text":"Wishing you a peaceful month. Our teams are here with software that looks after the details for you.","cta":"Start your project"},"eid":{"native":["عيد مبارك","ar"],"bg":"#0e4a43","bg2":"#14705f","a":"#f7cf62","b":"#a9ecd0","c":"#fffbe8","d":"#12705f","label":"Eid Mubarak","title":["Celebrate","what you've built."],"text":"Warm wishes to you and your family from everyone at SSoulSS.","cta":"Start your project"},"lunar":{"bg":"#7a1020","bg2":"#a81c2c","a":"#ffd166","b":"#ffa58a","c":"#ffe9b8","d":"#a81c2c","label":"Happy Lunar New Year","title":["A prosperous year","starts here."],"text":"Fresh starts call for solid foundations. Let us help you build the ones your business will grow on.","cta":"Start fresh"},"halloween":{"bg":"#241236","bg2":"#46216b","a":"#ff9a42","b":"#b48cff","c":"#f2e6ff","d":"#6a35a5","label":"Happy Halloween","title":["No tricks.","Just good software."],"text":"The only scary thing here is how long you have been putting up with that old spreadsheet.","cta":"Start your project"},"bonfire":{"bg":"#1b1530","bg2":"#3a2350","a":"#ff9f45","b":"#ff6b74","c":"#ffe082","d":"#a94a0c","label":"Bonfire Night","title":["Ideas with","a real spark."],"text":"Remember, remember: great products start with one good idea and a team that can carry it through.","cta":"Start your project"},"remembrance":{"bg":"#2a2a2e","bg2":"#3d3d43","a":"#ef6a6a","b":"#c93b40","c":"#17171a","d":"#8f2226","label":"Lest we forget","title":["We remember","those who served."],"text":"SSoulSS builds enterprise software and offers data and AI consulting from Kochi and London.","cta":"Contact us"},"thanksgiving":{"bg":"#5a2a12","bg2":"#8a4a1a","a":"#ffbe55","b":"#f0764f","c":"#f7e3b0","d":"#95480f","label":"Happy Thanksgiving","title":["Grateful for","every partner."],"text":"Thank you to the teams who trust us with their work. We are proud of what we have built together.","cta":"Start your project"},"national":{"bg":"#122a5c","bg2":"#1f4aa0","a":"#ffffff","b":"#6fb1ff","c":"#ffb547","d":"#1f4fb0","label":"Happy National Day","title":["Proud of where","we're building."],"text":"Celebrating with our customers and partners across the country today.","cta":"Start your project"},"football":{"bg":"#0f4a24","bg2":"#17753a","a":"#d8ff5a","b":"#ffffff","c":"#8ee6a8","d":"#17753a","label":"Football season","title":["Build your","winning team."],"text":"Strong at the back, quick up front. We will help you field software that wins matches.","cta":"Kick off"}}};
  var ZONES = {"AD":["Europe/Andorra"],"AE":["Asia/Dubai"],"AF":["Asia/Kabul"],"AG":["America/Antigua"],"AI":["America/Anguilla"],"AL":["Europe/Tirane"],"AM":["Asia/Yerevan"],"AO":["Africa/Luanda"],"AQ":["Antarctica/McMurdo","Antarctica/Casey","Antarctica/Davis","Antarctica/DumontDUrville","Antarctica/Mawson","Antarctica/Palmer","Antarctica/Rothera","Antarctica/Syowa","Antarctica/Troll","Antarctica/Vostok"],"AR":["America/Argentina/Buenos_Aires","America/Argentina/Cordoba","America/Argentina/Salta","America/Argentina/Jujuy","America/Argentina/Tucuman","America/Argentina/Catamarca","America/Argentina/La_Rioja","America/Argentina/San_Juan","America/Argentina/Mendoza","America/Argentina/San_Luis","America/Argentina/Rio_Gallegos","America/Argentina/Ushuaia","America/Buenos_Aires","America/Catamarca","America/Cordoba","America/Jujuy","America/Mendoza","America/Argentina/ComodRivadavia","America/Rosario"],"AS":["Pacific/Pago_Pago","US/Samoa","Pacific/Samoa"],"AT":["Europe/Vienna"],"AU":["Australia/Lord_Howe","Antarctica/Macquarie","Australia/Hobart","Australia/Melbourne","Australia/Sydney","Australia/Broken_Hill","Australia/Brisbane","Australia/Lindeman","Australia/Adelaide","Australia/Darwin","Australia/Perth","Australia/Eucla","Australia/ACT","Australia/LHI","Australia/NSW","Australia/North","Australia/Queensland","Australia/South","Australia/Tasmania","Australia/Victoria","Australia/West","Australia/Yancowinna","Australia/Canberra","Australia/Currie"],"AW":["America/Aruba"],"AX":["Europe/Mariehamn"],"AZ":["Asia/Baku"],"BA":["Europe/Sarajevo"],"BB":["America/Barbados"],"BD":["Asia/Dhaka","Asia/Dacca"],"BE":["Europe/Brussels"],"BF":["Africa/Ouagadougou"],"BG":["Europe/Sofia"],"BH":["Asia/Bahrain"],"BI":["Africa/Bujumbura"],"BJ":["Africa/Porto-Novo"],"BL":["America/St_Barthelemy"],"BM":["Atlantic/Bermuda"],"BN":["Asia/Brunei"],"BO":["America/La_Paz"],"BQ":["America/Kralendijk"],"BR":["America/Noronha","America/Belem","America/Fortaleza","America/Recife","America/Araguaina","America/Maceio","America/Bahia","America/Sao_Paulo","America/Campo_Grande","America/Cuiaba","America/Santarem","America/Porto_Velho","America/Boa_Vista","America/Manaus","America/Eirunepe","America/Rio_Branco","Brazil/Acre","Brazil/DeNoronha","Brazil/East","Brazil/West","America/Porto_Acre"],"BS":["America/Nassau"],"BT":["Asia/Thimphu","Asia/Thimbu"],"BW":["Africa/Gaborone"],"BY":["Europe/Minsk"],"BZ":["America/Belize"],"CA":["America/St_Johns","America/Halifax","America/Glace_Bay","America/Moncton","America/Goose_Bay","America/Blanc-Sablon","America/Toronto","America/Iqaluit","America/Atikokan","America/Winnipeg","America/Resolute","America/Rankin_Inlet","America/Regina","America/Swift_Current","America/Edmonton","America/Cambridge_Bay","America/Inuvik","America/Creston","America/Dawson_Creek","America/Fort_Nelson","America/Whitehorse","America/Dawson","America/Vancouver","Canada/Atlantic","Canada/Central","Canada/Eastern","Canada/Mountain","Canada/Newfoundland","Canada/Pacific","Canada/Saskatchewan","Canada/Yukon","America/Montreal","America/Nipigon","America/Pangnirtung","America/Rainy_River","America/Thunder_Bay","America/Yellowknife"],"CC":["Indian/Cocos"],"CD":["Africa/Kinshasa","Africa/Lubumbashi"],"CF":["Africa/Bangui"],"CG":["Africa/Brazzaville"],"CH":["Europe/Zurich"],"CI":["Africa/Abidjan","Africa/Timbuktu"],"CK":["Pacific/Rarotonga"],"CL":["America/Santiago","America/Punta_Arenas","Pacific/Easter","Chile/Continental","Chile/EasterIsland"],"CM":["Africa/Douala"],"CN":["Asia/Shanghai","Asia/Urumqi","Asia/Chongqing","Asia/Harbin","Asia/Kashgar","Asia/Chungking"],"CO":["America/Bogota"],"CR":["America/Costa_Rica"],"CU":["America/Havana"],"CV":["Atlantic/Cape_Verde"],"CW":["America/Curacao"],"CX":["Indian/Christmas"],"CY":["Asia/Nicosia","Asia/Famagusta","Europe/Nicosia"],"CZ":["Europe/Prague"],"DE":["Europe/Berlin","Europe/Busingen","Atlantic/Jan_Mayen"],"DJ":["Africa/Djibouti"],"DK":["Europe/Copenhagen"],"DM":["America/Dominica"],"DO":["America/Santo_Domingo"],"DZ":["Africa/Algiers"],"EC":["America/Guayaquil","Pacific/Galapagos"],"EE":["Europe/Tallinn"],"EG":["Africa/Cairo"],"EH":["Africa/El_Aaiun"],"ER":["Africa/Asmara"],"ES":["Europe/Madrid","Africa/Ceuta","Atlantic/Canary"],"ET":["Africa/Addis_Ababa"],"FI":["Europe/Helsinki"],"FJ":["Pacific/Fiji"],"FK":["Atlantic/Stanley"],"FM":["Pacific/Chuuk","Pacific/Pohnpei","Pacific/Kosrae"],"FO":["Atlantic/Faroe","Atlantic/Faeroe"],"FR":["Europe/Paris"],"GA":["Africa/Libreville"],"GB":["Europe/London","Europe/Belfast"],"GD":["America/Grenada"],"GE":["Asia/Tbilisi"],"GF":["America/Cayenne"],"GG":["Europe/Guernsey"],"GH":["Africa/Accra"],"GI":["Europe/Gibraltar"],"GL":["America/Nuuk","America/Danmarkshavn","America/Scoresbysund","America/Thule","America/Godthab"],"GM":["Africa/Banjul"],"GN":["Africa/Conakry"],"GP":["America/Guadeloupe"],"GQ":["Africa/Malabo"],"GR":["Europe/Athens"],"GS":["Atlantic/South_Georgia"],"GT":["America/Guatemala"],"GU":["Pacific/Guam"],"GW":["Africa/Bissau"],"GY":["America/Guyana"],"HK":["Asia/Hong_Kong"],"HN":["America/Tegucigalpa"],"HR":["Europe/Zagreb"],"HT":["America/Port-au-Prince"],"HU":["Europe/Budapest"],"ID":["Asia/Jakarta","Asia/Pontianak","Asia/Makassar","Asia/Jayapura","Asia/Ujung_Pandang"],"IE":["Europe/Dublin"],"IL":["Asia/Jerusalem","Asia/Tel_Aviv"],"IM":["Europe/Isle_of_Man"],"IN":["Asia/Kolkata","Asia/Calcutta"],"IO":["Indian/Chagos"],"IQ":["Asia/Baghdad"],"IR":["Asia/Tehran"],"IS":["Atlantic/Reykjavik"],"IT":["Europe/Rome"],"JE":["Europe/Jersey"],"JM":["America/Jamaica"],"JO":["Asia/Amman"],"JP":["Asia/Tokyo"],"KE":["Africa/Nairobi","Africa/Asmera"],"KG":["Asia/Bishkek"],"KH":["Asia/Phnom_Penh"],"KI":["Pacific/Tarawa","Pacific/Kanton","Pacific/Kiritimati","Pacific/Enderbury"],"KM":["Indian/Comoro"],"KN":["America/St_Kitts"],"KP":["Asia/Pyongyang"],"KR":["Asia/Seoul"],"KW":["Asia/Kuwait"],"KY":["America/Cayman"],"KZ":["Asia/Almaty","Asia/Qyzylorda","Asia/Qostanay","Asia/Aqtobe","Asia/Aqtau","Asia/Atyrau","Asia/Oral"],"LA":["Asia/Vientiane"],"LB":["Asia/Beirut"],"LC":["America/St_Lucia"],"LI":["Europe/Vaduz"],"LK":["Asia/Colombo"],"LR":["Africa/Monrovia"],"LS":["Africa/Maseru"],"LT":["Europe/Vilnius"],"LU":["Europe/Luxembourg"],"LV":["Europe/Riga"],"LY":["Africa/Tripoli"],"MA":["Africa/Casablanca"],"MC":["Europe/Monaco"],"MD":["Europe/Chisinau","Europe/Tiraspol"],"ME":["Europe/Podgorica"],"MF":["America/Marigot"],"MG":["Indian/Antananarivo"],"MH":["Pacific/Majuro","Pacific/Kwajalein"],"MK":["Europe/Skopje"],"ML":["Africa/Bamako"],"MM":["Asia/Yangon","Asia/Rangoon"],"MN":["Asia/Ulaanbaatar","Asia/Hovd","Asia/Choibalsan","Asia/Ulan_Bator"],"MO":["Asia/Macau","Asia/Macao"],"MP":["Pacific/Saipan"],"MQ":["America/Martinique"],"MR":["Africa/Nouakchott"],"MS":["America/Montserrat"],"MT":["Europe/Malta"],"MU":["Indian/Mauritius"],"MV":["Indian/Maldives"],"MW":["Africa/Blantyre"],"MX":["America/Mexico_City","America/Cancun","America/Merida","America/Monterrey","America/Matamoros","America/Chihuahua","America/Ciudad_Juarez","America/Ojinaga","America/Mazatlan","America/Bahia_Banderas","America/Hermosillo","America/Tijuana","Mexico/BajaNorte","Mexico/BajaSur","Mexico/General","America/Ensenada","America/Santa_Isabel"],"MY":["Asia/Kuala_Lumpur","Asia/Kuching"],"MZ":["Africa/Maputo"],"NA":["Africa/Windhoek"],"NC":["Pacific/Noumea"],"NE":["Africa/Niamey"],"NF":["Pacific/Norfolk"],"NG":["Africa/Lagos"],"NI":["America/Managua"],"NL":["Europe/Amsterdam"],"NO":["Europe/Oslo"],"NP":["Asia/Kathmandu","Asia/Katmandu"],"NR":["Pacific/Nauru"],"NU":["Pacific/Niue"],"NZ":["Pacific/Auckland","Pacific/Chatham","Antarctica/South_Pole"],"OM":["Asia/Muscat"],"PA":["America/Panama","America/Coral_Harbour"],"PE":["America/Lima"],"PF":["Pacific/Tahiti","Pacific/Marquesas","Pacific/Gambier"],"PG":["Pacific/Port_Moresby","Pacific/Bougainville","Pacific/Truk","Pacific/Yap"],"PH":["Asia/Manila"],"PK":["Asia/Karachi"],"PL":["Europe/Warsaw"],"PM":["America/Miquelon"],"PN":["Pacific/Pitcairn"],"PR":["America/Puerto_Rico","America/Virgin"],"PS":["Asia/Gaza","Asia/Hebron"],"PT":["Europe/Lisbon","Atlantic/Madeira","Atlantic/Azores"],"PW":["Pacific/Palau"],"PY":["America/Asuncion"],"QA":["Asia/Qatar"],"RE":["Indian/Reunion"],"RO":["Europe/Bucharest"],"RS":["Europe/Belgrade"],"RU":["Europe/Kaliningrad","Europe/Moscow","Europe/Kirov","Europe/Volgograd","Europe/Astrakhan","Europe/Saratov","Europe/Ulyanovsk","Europe/Samara","Asia/Yekaterinburg","Asia/Omsk","Asia/Novosibirsk","Asia/Barnaul","Asia/Tomsk","Asia/Novokuznetsk","Asia/Krasnoyarsk","Asia/Irkutsk","Asia/Chita","Asia/Yakutsk","Asia/Khandyga","Asia/Vladivostok","Asia/Ust-Nera","Asia/Magadan","Asia/Sakhalin","Asia/Srednekolymsk","Asia/Kamchatka","Asia/Anadyr"],"UA":["Europe/Simferopol","Europe/Kyiv","Europe/Uzhgorod","Europe/Zaporozhye","Europe/Kiev"],"RW":["Africa/Kigali"],"SA":["Asia/Riyadh"],"SB":["Pacific/Guadalcanal","Pacific/Ponape"],"SC":["Indian/Mahe"],"SD":["Africa/Khartoum"],"SE":["Europe/Stockholm"],"SG":["Asia/Singapore"],"SH":["Atlantic/St_Helena"],"SI":["Europe/Ljubljana"],"SJ":["Arctic/Longyearbyen"],"SK":["Europe/Bratislava"],"SL":["Africa/Freetown"],"SM":["Europe/San_Marino"],"SN":["Africa/Dakar"],"SO":["Africa/Mogadishu"],"SR":["America/Paramaribo"],"SS":["Africa/Juba"],"ST":["Africa/Sao_Tome"],"SV":["America/El_Salvador"],"SX":["America/Lower_Princes"],"SY":["Asia/Damascus"],"SZ":["Africa/Mbabane"],"TC":["America/Grand_Turk"],"TD":["Africa/Ndjamena"],"TF":["Indian/Kerguelen"],"TG":["Africa/Lome"],"TH":["Asia/Bangkok"],"TJ":["Asia/Dushanbe"],"TK":["Pacific/Fakaofo"],"TL":["Asia/Dili"],"TM":["Asia/Ashgabat","Asia/Ashkhabad"],"TN":["Africa/Tunis"],"TO":["Pacific/Tongatapu"],"TR":["Europe/Istanbul","Asia/Istanbul"],"TT":["America/Port_of_Spain"],"TV":["Pacific/Funafuti"],"TW":["Asia/Taipei"],"TZ":["Africa/Dar_es_Salaam"],"UG":["Africa/Kampala"],"UM":["Pacific/Midway","Pacific/Wake"],"US":["America/New_York","America/Detroit","America/Kentucky/Louisville","America/Kentucky/Monticello","America/Indiana/Indianapolis","America/Indiana/Vincennes","America/Indiana/Winamac","America/Indiana/Marengo","America/Indiana/Petersburg","America/Indiana/Vevay","America/Chicago","America/Indiana/Tell_City","America/Indiana/Knox","America/Menominee","America/North_Dakota/Center","America/North_Dakota/New_Salem","America/North_Dakota/Beulah","America/Denver","America/Boise","America/Phoenix","America/Los_Angeles","America/Anchorage","America/Juneau","America/Sitka","America/Metlakatla","America/Yakutat","America/Nome","America/Adak","Pacific/Honolulu","US/Alaska","US/Aleutian","US/Arizona","US/Central","US/East-Indiana","US/Eastern","US/Hawaii","US/Indiana-Starke","US/Michigan","US/Mountain","US/Pacific","America/Indianapolis","America/Knox_IN","America/Louisville","America/Atka","America/Fort_Wayne","America/Shiprock","Pacific/Johnston"],"UY":["America/Montevideo"],"UZ":["Asia/Samarkand","Asia/Tashkent"],"VA":["Europe/Vatican"],"VC":["America/St_Vincent"],"VE":["America/Caracas"],"VG":["America/Tortola"],"VI":["America/St_Thomas"],"VN":["Asia/Ho_Chi_Minh","Asia/Saigon"],"VU":["Pacific/Efate"],"WF":["Pacific/Wallis"],"WS":["Pacific/Apia"],"YE":["Asia/Aden"],"YT":["Indian/Mayotte"],"ZA":["Africa/Johannesburg"],"ZM":["Africa/Lusaka"],"ZW":["Africa/Harare"]};
  var STORE = 'ssoulss-region';
  var DAY = 864e5;
  var root = document.documentElement;
  var query = new URLSearchParams(location.search);

  // What is being previewed: `occasion` from the menu, or country/date/theme from
  // the address bar. Kept for this tab only, so it follows the visitor from page
  // to page and is gone when the tab closes.
  var VIEW = 'ssoulss-view', view = {};
  function keep(v) {
    view = v;
    try { Object.keys(v).length ? sessionStorage.setItem(VIEW, JSON.stringify(v)) : sessionStorage.removeItem(VIEW); } catch (e) {}
  }
  try { view = JSON.parse(sessionStorage.getItem(VIEW)) || {}; } catch (e) {}
  var asked = {};
  ['country', 'date', 'theme'].forEach(function (k) { if (query.get(k)) asked[k] = query.get(k); });
  if (Object.keys(asked).length) keep(asked);
  // A choice in the menu replaces whatever the address asked for
  function choice(v) { keep(v); if (location.search) history.replaceState(null, '', location.pathname + location.hash); }

  // ── Country ──────────────────────────────────────────────────────────────
  function saved() { try { return localStorage.getItem(STORE) || ''; } catch (e) { return ''; } }
  function fromTimeZone() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    for (var c in ZONES) if (ZONES[c].indexOf(tz) > -1) return c;
    return '';
  }
  function fromLanguage() { // only when the time zone names no country, e.g. "UTC"
    var m = /[-_]([A-Z]{2})\b/.exec(navigator.language || '');
    return m && ZONES[m[1]] ? m[1] : '';
  }
  function valid(c) { c = (c || '').toUpperCase(); return ZONES[c] ? c : ''; }
  function findCountry() {
    return valid(view.country) || valid(saved()) || fromTimeZone() || fromLanguage();
  }

  // ── Dates (always the visitor's local calendar day) ───────────────────────
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function today() {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(view.date || '');
    var d = p ? new Date(+p[1], p[2] - 1, +p[3]) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  }
  function within(md, from, to) { return from <= to ? md >= from && md <= to : md >= from || md <= to; }
  function near(d, target, before, after) {
    var diff = Math.round((d - target) / DAY);
    return diff >= -(before || 0) && diff <= (after || 0);
  }
  function hijri(d) {
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', day: 'numeric' });
      if (f.resolvedOptions().calendar.indexOf('islamic') !== 0) return '';
      var o = {};
      f.formatToParts(d).forEach(function (p) { o[p.type] = +p.value; });
      return pad(o.month) + '-' + pad(o.day);
    } catch (e) { return ''; }
  }
  function onDate(ev, d) {
    if (ev.from) return within(pad(d.getMonth() + 1) + '-' + pad(d.getDate()), ev.from, ev.to);
    if (ev.hijri) { var h = hijri(d); return !!h && within(h, ev.hijri.from, ev.hijri.to); }
    if (ev.dates) return ev.dates.some(function (s) {
      var p = s.split('-');
      return near(d, new Date(+p[0], p[1] - 1, +p[2], 12), ev.before, ev.after);
    });
    if (ev.weekday) {
      var w = ev.weekday, first = new Date(d.getFullYear(), w.month - 1, 1, 12);
      var day = 1 + (w.day - first.getDay() + 7) % 7 + (w.nth - 1) * 7;
      return near(d, new Date(d.getFullYear(), w.month - 1, day, 12), ev.before, ev.after);
    }
    return false;
  }

  // ── Pick ─────────────────────────────────────────────────────────────────
  function listed(list, c) {
    return list.some(function (x) { return x === c || (DATA.groups[x] || []).indexOf(c) > -1; });
  }
  function season(c, d) {
    var climate = c ? 'north' : 'unknown';
    for (var k in DATA.climate_countries) if (DATA.climate_countries[k].indexOf(c) > -1) climate = k;
    return DATA.climates[climate][d.getMonth()];
  }
  function pick(c, d) {
    var forced = view.theme || DATA.force;
    if (forced && DATA.themes[forced]) return { theme: forced };
    for (var i = 0; i < DATA.events.length; i++) {
      var ev = DATA.events[i];
      if (ev.countries && !listed(ev.countries, c)) continue;
      if (ev.except && listed(ev.except, c)) continue;
      if (onDate(ev, d)) return ev;
    }
    return { theme: season(c, d) };
  }

  // ── Rosette: one generated emblem, a different pattern per theme ──────────
  // Each shape is one unit tall, points up, and grows from its base at 0,0.
  var SHAPE = {
    petal: 'M0 0C-.42-.3-.4-.82 0-1C.4-.82 .42-.3 0 0Z',
    round: 'M0 0C-.75-.2-.65-1 0-1S.75-.2 0 0Z',
    leaf: 'M0 0C-.3-.25-.3-.7 0-1C.3-.7 .3-.25 0 0Z',
    notch: 'M0 0C-.6-.25-.62-.95-.2-1Q-.08-.98 0-.84Q.08-.98 .2-1C.62-.95 .6-.25 0 0Z',
    heart: 'M0 0C-.25-.35-.62-.5-.52-.82C-.42-1.06-.1-1.02 0-.76C.1-1.02 .42-1.06 .52-.82C.62-.5 .25-.35 0 0Z',
    flame: 'M0 0C-.42-.04-.44-.4-.22-.6C-.1-.72-.04-.85 0-1C.08-.8 .16-.72 .24-.58C.42-.36 .4-.04 0 0Z',
    drop: 'M0 0C-.36 0-.4-.42 0-1C.4-.42 .36 0 0 0Z',
    dot: 'M0 0A.5.5 0 1 1 .001 0Z',
    kite: 'M0 0L-.34-.6L0-1L.34-.6Z',
    diamond: 'M0 0L-.3-.5L0-1L.3-.5Z',
    ray: 'M-.05 0L-.02-1H.02L.05 0Z',
    tri: 'M-.42 0L0-1L.42 0Z',
    spark: 'M0-1Q.07-.57 .4-.5Q.07-.43 0 0Q-.07-.43-.4-.5Q-.07-.57 0-1Z',
    scallop: 'M-.5 0A.5.5 0 0 1 .5 0Z',
    arm: 'M-.022 0V-1H.022V0ZM0-.42L-.2-.62L-.17-.66L0-.49L.17-.66L.2-.62ZM0-.62L-.17-.79L-.14-.83L0-.69L.14-.83L.17-.79ZM0-.22L-.13-.35L-.1-.39L0-.29L.1-.39L.13-.35Z',
    penta: 'M0 0L-.48-.35L-.3-.9H.3L.48-.35Z'
  };
  // Rings, outside in: [shape, how many, distance from centre, size, colour, opacity]
  var ART = {
    'default': [['ray', 72, 400, 60, 'b', .5], ['petal', 24, 290, 120, 'b', .35], ['petal', 24, 215, 120, 'a', 1], ['dot', 24, 200, 16, 'c', 1], ['round', 12, 90, 105, 'b', 1], ['petal', 12, 60, 80, 'c', 1]],
    winter: [['spark', 24, 420, 46, 'b', .6], ['arm', 6, 60, 370, 'b', 1], ['arm', 6, 50, 250, 'a', .9, 30], ['diamond', 12, 300, 60, 'c', .8, 15], ['kite', 6, 40, 110, 'a', 1], ['dot', 18, 150, 14, 'b', 1]],
    spring: [['dot', 40, 430, 14, 'c', .8], ['notch', 10, 235, 190, 'a', .35, 18], ['notch', 10, 160, 190, 'a', 1], ['leaf', 10, 270, 120, 'c', .9, 18], ['notch', 5, 40, 125, 'b', 1], ['dot', 15, 60, 18, 'c', 1]],
    summer: [['ray', 48, 330, 140, 'a', .6], ['tri', 24, 290, 90, 'a', 1], ['scallop', 24, 262, 66, 'b', 1], ['petal', 16, 130, 120, 'c', .9], ['round', 16, 70, 80, 'a', 1]],
    autumn: [['leaf', 18, 330, 135, 'b', .55, 10], ['leaf', 18, 235, 145, 'a', 1], ['dot', 18, 385, 22, 'c', .9], ['leaf', 12, 130, 120, 'b', 1, 15], ['leaf', 12, 60, 95, 'c', 1]],
    monsoon: [['drop', 36, 385, 70, 'b', .45], ['drop', 24, 290, 95, 'a', .8], ['scallop', 24, 262, 70, 'b', .9], ['drop', 18, 160, 85, 'c', 1], ['scallop', 12, 118, 62, 'a', 1], ['drop', 8, 40, 65, 'b', 1]],
    kerala: [['dot', 60, 432, 14, 'a', .9], ['leaf', 28, 300, 145, 'b', .55], ['leaf', 14, 195, 175, 'b', 1], ['petal', 14, 215, 90, 'a', 1, 12.86], ['scallop', 14, 150, 66, 'c', 1], ['round', 10, 60, 88, 'a', 1], ['petal', 10, 34, 56, 'c', 1]],
    dunes: [['spark', 24, 415, 42, 'c', .7], ['scallop', 16, 330, 132, 'b', .4], ['scallop', 16, 270, 110, 'b', .75, 11.25], ['scallop', 16, 215, 88, 'a', 1], ['kite', 16, 110, 95, 'c', 1], ['tri', 8, 34, 80, 'a', 1]],
    xmas: [['dot', 36, 420, 20, 'a', .8], ['leaf', 36, 290, 110, 'c', .18], ['kite', 16, 250, 130, 'a', 1], ['dot', 16, 262, 34, 'b', 1, 11.25], ['arm', 8, 60, 190, 'c', 1], ['kite', 8, 40, 95, 'b', 1, 22.5]],
    newyear: [['ray', 60, 260, 210, 'a', .7], ['ray', 60, 200, 190, 'b', .6, 3], ['spark', 20, 400, 62, 'c', 1], ['spark', 12, 270, 80, 'a', 1], ['ray', 36, 90, 130, 'c', .9], ['dot', 24, 170, 14, 'b', 1], ['spark', 8, 40, 90, 'a', 1]],
    festive: [['dot', 48, 430, 14, 'a', .8], ['spark', 24, 350, 74, 'b', .8], ['kite', 12, 215, 160, 'a', 1], ['spark', 12, 250, 74, 'c', 1, 15], ['petal', 12, 110, 110, 'b', 1], ['spark', 12, 40, 80, 'a', 1]],
    earth: [['dot', 48, 430, 14, 'b', .8], ['leaf', 24, 300, 130, 'a', .45], ['leaf', 12, 185, 170, 'a', 1], ['drop', 12, 215, 100, 'b', 1, 15], ['leaf', 12, 80, 105, 'c', 1], ['dot', 12, 60, 18, 'b', 1]],
    valentine: [['dot', 48, 430, 12, 'a', .7], ['heart', 16, 300, 110, 'b', .55], ['heart', 12, 180, 125, 'a', 1], ['dot', 12, 200, 18, 'c', 1, 15], ['heart', 8, 70, 100, 'b', 1], ['heart', 6, 24, 56, 'c', 1]],
    'st-patrick': [['dot', 36, 430, 14, 'b', .8], ['heart', 12, 300, 125, 'a', .4], ['heart', 9, 190, 150, 'a', 1], ['spark', 9, 270, 70, 'b', 1, 20], ['heart', 3, 20, 160, 'c', 1]],
    holi: [['dot', 24, 400, 52, 'b', .75], ['dot', 24, 340, 40, 'c', .9, 7.5], ['round', 12, 215, 135, 'a', 1], ['round', 12, 150, 120, 'b', 1, 15], ['round', 10, 85, 95, 'c', 1], ['dot', 10, 50, 26, 'a', 1]],
    vishu: [['dot', 48, 425, 18, 'a', .7], ['petal', 30, 310, 105, 'b', .45], ['petal', 20, 215, 125, 'a', 1], ['dot', 20, 225, 22, 'c', 1, 9], ['round', 14, 120, 100, 'b', 1], ['petal', 10, 45, 80, 'a', 1]],
    onam: [['dot', 60, 432, 22, 'a', .9], ['round', 36, 345, 78, 'c', .95], ['petal', 24, 255, 105, 'b', 1], ['round', 24, 200, 70, 'a', 1], ['petal', 16, 120, 95, 'c', 1], ['round', 12, 62, 72, 'b', 1]],
    diwali: [['dot', 48, 432, 12, 'c', .9], ['flame', 16, 335, 92, 'a', 1], ['scallop', 16, 318, 92, 'b', 1], ['petal', 32, 215, 100, 'c', .5], ['petal', 16, 170, 120, 'b', 1], ['kite', 16, 100, 95, 'a', 1], ['round', 8, 34, 72, 'c', 1]],
    ramadan: [['ray', 64, 405, 50, 'b', .6], ['kite', 16, 270, 150, 'a', .9], ['kite', 16, 215, 130, 'b', .8, 11.25], ['diamond', 16, 170, 80, 'c', 1], ['tri', 8, 70, 120, 'a', 1], ['kite', 8, 30, 85, 'c', 1, 22.5]],
    eid: [['spark', 16, 400, 70, 'a', 1], ['kite', 16, 270, 135, 'b', .85, 11.25], ['tri', 16, 200, 120, 'a', 1], ['diamond', 16, 170, 70, 'c', 1, 11.25], ['tri', 8, 60, 120, 'b', 1], ['kite', 8, 30, 80, 'a', 1, 22.5]],
    lunar: [['dot', 40, 430, 16, 'a', .9], ['scallop', 20, 350, 112, 'b', .5], ['scallop', 20, 305, 98, 'a', 1], ['notch', 5, 90, 210, 'c', 1], ['notch', 5, 60, 140, 'b', 1, 36], ['ray', 15, 40, 95, 'a', 1], ['dot', 15, 130, 14, 'a', 1]],
    halloween: [['spark', 18, 415, 52, 'b', .8], ['ray', 16, 60, 360, 'b', .7], ['scallop', 16, 330, 130, 'b', .35], ['scallop', 16, 232, 92, 'b', .5], ['round', 10, 135, 125, 'a', 1], ['round', 10, 70, 80, 'c', .95, 18]],
    bonfire: [['ray', 72, 330, 140, 'a', .6], ['spark', 18, 385, 64, 'c', 1], ['flame', 24, 235, 120, 'b', .9], ['flame', 16, 160, 120, 'a', 1], ['flame', 10, 70, 100, 'c', 1]],
    remembrance: [['round', 4, 20, 330, 'b', 1, 45], ['round', 4, 10, 300, 'a', 1], ['dot', 24, 105, 12, 'c', 1], ['ray', 24, 40, 75, 'c', 1], ['dot', 1, -50, 100, 'c', 1]],
    thanksgiving: [['leaf', 24, 330, 130, 'b', .5], ['drop', 24, 250, 110, 'a', 1, 7.5], ['leaf', 16, 160, 120, 'b', 1], ['dot', 16, 185, 22, 'c', 1, 11.25], ['leaf', 12, 60, 105, 'c', 1]],
    national: [['tri', 40, 385, 62, 'a', .9], ['tri', 40, 325, 50, 'c', .9, 4.5], ['ray', 24, 110, 200, 'b', 1], ['dot', 24, 298, 16, 'a', 1], ['spark', 12, 200, 70, 'c', 1, 7.5], ['petal', 12, 40, 80, 'a', 1]],
    football: [['ray', 60, 405, 55, 'b', .5], ['penta', 10, 300, 105, 'c', .4, 18], ['penta', 10, 205, 105, 'a', 1], ['penta', 5, 105, 105, 'b', 1, 36], ['penta', 5, 20, 92, 'a', 1]]
  };
  function rosette(name) {
    var out = '<svg viewBox="-500 -500 1000 1000" aria-hidden="true" focusable="false">';
    (ART[name] || ART['default']).forEach(function (r, i) {
      out += '<g class="ring ring-' + (i % 2 ? 'b' : 'a') + '" fill="var(--' + r[4] + ')" opacity="' + r[5] + '">';
      for (var n = 0; n < r[1]; n++) {
        out += '<path d="' + SHAPE[r[0]] + '" transform="rotate(' + (n * 360 / r[1] + (r[6] || 0)).toFixed(2) + ')translate(0 ' + -r[2] + ')scale(' + r[3] + ')"/>';
      }
      out += '</g>';
    });
    return out + '</svg>';
  }

  // ── Apply ────────────────────────────────────────────────────────────────
  var country, chosen, theme;
  function choose() {
    country = findCountry();
    chosen = null;
    if (view.occasion) occasions(country).forEach(function (l) { l.forEach(function (x) { if (x[0] === view.occasion) chosen = x[1]; }); });
    chosen = chosen || pick(country, today());
    theme = DATA.themes[chosen.theme];
    root.setAttribute('data-theme', chosen.theme);
    root.setAttribute('data-country', country);
    ['bg', 'bg2', 'a', 'b', 'c', 'd'].forEach(function (k) {
      root.style.setProperty('--' + k, (chosen.colors && chosen.colors[k]) || theme[k]);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = (chosen.colors && chosen.colors.bg) || theme.bg;
  }
  function text(sel, value) {
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = value; el.hidden = !value; });
  }
  // [words, language code]: the festival's own greeting, or a welcome in the
  // visitor's language
  function greeting() {
    var own = chosen.native || theme.native, g = DATA.greetings, t = chosen.theme;
    if (t === 'remembrance') return ['', 'en'];
    if (own) return own;
    for (var l in g) if (g[l].countries.indexOf(country) > -1) return [g[l][t === 'lunar' ? 'newyear' : t] || g[l].welcome, l];
    return [Object.keys(chosen).length > 1 ? '' : 'Welcome', 'en']; // English festivals already greet in English
  }
  function paint() {
    var hello = greeting();
    text('[data-hero="native"]', hello[0]);
    document.querySelectorAll('[data-hero="native"]').forEach(function (el) { el.lang = hello[1]; el.dir = /^(ar|fa|he|ur)$/.test(hello[1]) ? 'rtl' : 'ltr'; });
    document.querySelectorAll('[data-rosette]').forEach(function (el) { el.innerHTML = rosette(chosen.theme); });
    text('[data-hero="label"]', chosen.label || theme.label);
    text('[data-hero="wish"]', Object.keys(chosen).length > 1 ? chosen.label || theme.label : ''); // festivals only
    text('[data-hero="title"]', (chosen.title || theme.title)[0]);
    text('[data-hero="accent"]', (chosen.title || theme.title)[1]);
    text('[data-hero="text"]', chosen.text || theme.text);
    text('[data-hero="cta"]', theme.cta);
  }
  // Everything this country sees in a year: its festivals, then its seasons
  function occasions(c) {
    var seen = {}, list = [];
    DATA.events.forEach(function (ev) {
      if ((ev.countries && !listed(ev.countries, c)) || (ev.except && listed(ev.except, c))) return;
      var name = (ev.label || DATA.themes[ev.theme].label).replace(/^Happy /, '');
      if (!seen[name]) { seen[name] = 1; list.push([name, ev]); }
    });
    if (seen['Merry Christmas']) list = list.filter(function (x) { return x[1].theme !== 'festive'; });
    var seasons = {};
    for (var m = 0; m < 12; m++) seasons[season(c, new Date(2027, m, 1, 12))] = 1;
    return [list, Object.keys(seasons).map(function (t) { return [t === 'kerala' ? 'Kerala' : DATA.themes[t].label || 'All year', { theme: t }]; })];
  }
  function regionPicker() {
    var sel = document.getElementById('region'), occ = document.getElementById('occasion');
    if (!sel) return;
    var menu = document.getElementById('region-menu'), panel = document.getElementById('region-panel'), button = menu.querySelector('button');
    var names = null;
    try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}
    function name(c) { return names ? names.of(c) : c; }
    function group(label, items) {
      var g = document.createElement('optgroup'); g.label = label;
      items.forEach(function (x) { g.appendChild(new Option(x[0], x[1])); });
      return g;
    }
    function open(yes) { panel.hidden = !yes; button.setAttribute('aria-expanded', yes); }
    function refresh() {
      var label = document.getElementById('region-name');
      label.textContent = country ? name(country) : 'Country';
      label.setAttribute('data-code', country); // phones show the short code
      button.setAttribute('aria-label', 'Country: ' + (country ? name(country) : 'not known') + '. Change country or theme');
      var o = occasions(country); 
      occ.textContent = '';
      occ.add(new Option('Today', ''));
      occ.add(group('Festivals and events', o[0].map(function (x) { return [x[0], x[0]]; })));
      occ.add(group('Seasons', o[1].map(function (x) { return [x[0], x[0]]; })));
      occ.value = view.occasion || '';
      if (occ.selectedIndex < 0) occ.value = '';
    }
    function show() { choose(); paint(); document.dispatchEvent(new Event('themechange')); }
    var auto = fromTimeZone() || fromLanguage();
    if (auto) sel.options[0].textContent = 'My country (' + name(auto) + ')';
    sel.add(group('Popular', ['IN', 'AE', 'GB'].map(function (c) { return [name(c), c]; })));
    sel.add(group('All countries', Object.keys(ZONES).map(function (c) { return [name(c), c]; })
      .sort(function (x, y) { return x[0].localeCompare(y[0]); })));
    sel.value = valid(view.country) || valid(saved());
    refresh();
    menu.hidden = false;
    button.addEventListener('click', function () { open(panel.hidden); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); button.focus(); } });
    sel.addEventListener('change', function () {
      try { sel.value ? localStorage.setItem(STORE, sel.value) : localStorage.removeItem(STORE); } catch (e) {}
      choice({});
      show(); refresh();
    });
    occ.addEventListener('change', function () {
      var v = {};
      if (view.country) v.country = view.country;
      if (occ.value) v.occasion = occ.value;
      choice(v);
      show();
    });
  }

  choose();
  window.SoulTheme = {
    paint: paint,
    // For checking the calendar from the console: SoulTheme.at('IN', '2027-10-29')
    at: function (c, iso) { var p = iso.split('-'); return pick(c, new Date(+p[0], p[1] - 1, +p[2], 12)).theme; },
    get country() { return country; },
    get theme() { return chosen.theme; },
    get colors() { var o = {}; ['bg', 'bg2', 'a', 'b', 'c', 'd'].forEach(function (k) { o[k] = (chosen.colors && chosen.colors[k]) || theme[k]; }); return o; },
    get year() { var d = today(); return d.getFullYear() + (d.getMonth() ? 1 : 0); }
  };
  document.addEventListener('DOMContentLoaded', function () { paint(); regionPicker(); });
})();
