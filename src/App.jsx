import { useState, useEffect, useRef, useMemo } from "react";

const ALL_DESTINATIONS = [
  { id:1, name:"Eiffel Tower", city:"Paris", country:"France", continent:"Europe", emoji:"🗼", category:"landmark", wheelchair:5, visual:5, hearing:4, cognitive:4, tags:["Lift Access","Audio Guides","Tactile Maps"], desc:"All three levels accessible by lift. Tactile scale models, audio descriptions in 14 languages.", rating:4.9, reviews:2341 },
  { id:2, name:"Colosseum", city:"Rome", country:"Italy", continent:"Europe", emoji:"🏛️", category:"history", wheelchair:4, visual:5, hearing:4, cognitive:4, tags:["Tactile Replicas","Priority Entry","Audio Tours"], desc:"Ramps to arena floor, tactile architectural models, free wheelchair loan. Priority disability entry.", rating:4.7, reviews:1892 },
  { id:3, name:"Sagrada Família", city:"Barcelona", country:"Spain", continent:"Europe", emoji:"⛪", category:"architecture", wheelchair:5, visual:5, hearing:5, cognitive:4, tags:["Sign Language Tours","Tactile Models","Sensory Hours"], desc:"Fully lift-accessible, tactile Gaudí models, BSL/LSE tours Saturdays, sensory-quiet Sunday mornings.", rating:4.9, reviews:2103 },
  { id:4, name:"Acropolis", city:"Athens", country:"Greece", continent:"Europe", emoji:"🏛️", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:3, tags:["Audio Guides","Accessible Path","Tactile Exhibits"], desc:"New accessible path to summit opened 2020. Tactile exhibits at museum, multilingual audio guides.", rating:4.5, reviews:987 },
  { id:5, name:"Anne Frank House", city:"Amsterdam", country:"Netherlands", continent:"Europe", emoji:"🏠", category:"history", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Lift Access","Video Subtitles","Virtual Tour"], desc:"Lift to all floors, subtitled films, downloadable audio tour, virtual accessibility for homebound visitors.", rating:4.8, reviews:1456 },
  { id:6, name:"Big Ben & Parliament", city:"London", country:"UK", continent:"Europe", emoji:"🕰️", category:"landmark", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Blue Badge Parking","Audio Guides","Induction Loops"], desc:"Induction loops throughout Parliament, blue badge parking, accessible Jubilee line nearby.", rating:4.6, reviews:1678 },
  { id:7, name:"Neuschwanstein Castle", city:"Füssen", country:"Germany", continent:"Europe", emoji:"🏰", category:"architecture", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Partial Access","Audio Guide","Shuttle Service"], desc:"Castle interior has stairs but shuttle to hilltop, partial ground floor access, audio tours available.", rating:4.3, reviews:765 },
  { id:8, name:"Louvre Museum", city:"Paris", country:"France", continent:"Europe", emoji:"🖼️", category:"art", wheelchair:5, visual:5, hearing:4, cognitive:5, tags:["Full Wheelchair","Braille Guides","Tactile Art"], desc:"Fully accessible, tactile art replicas, Braille guides, sign language tours booked in advance.", rating:4.9, reviews:2890 },
  { id:9, name:"Stonehenge", city:"Wiltshire", country:"UK", continent:"Europe", emoji:"🪨", category:"history", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Flat Path","Audio Wands","Accessible Shuttle"], desc:"Fully flat circular path, free audio wands with extended disability loop, shuttle from accessible car park.", rating:4.7, reviews:1123 },
  { id:10, name:"Prado Museum", city:"Madrid", country:"Spain", continent:"Europe", emoji:"🎨", category:"art", wheelchair:5, visual:5, hearing:5, cognitive:4, tags:["Free Admission","Tactile Rooms","BSL Tours"], desc:"Free admission for disabled visitors + carer. Dedicated tactile room, BSL tours, braille catalogue.", rating:4.8, reviews:988 },
  { id:11, name:"Uffizi Gallery", city:"Florence", country:"Italy", continent:"Europe", emoji:"🖼️", category:"art", wheelchair:4, visual:4, hearing:3, cognitive:4, tags:["Lift Access","Audio Guide","Priority Booking"], desc:"Lift access throughout, priority disability booking, multilingual audio guides for major works.", rating:4.7, reviews:876 },
  { id:12, name:"Vatican Museums", city:"Vatican City", country:"Vatican", continent:"Europe", emoji:"⛪", category:"art", wheelchair:5, visual:4, hearing:4, cognitive:3, tags:["Free Wheelchair Loan","Accessible Route","Audio Tour"], desc:"Free wheelchair loan, dedicated accessible route avoiding stairs, audio tours in 8 languages.", rating:4.8, reviews:2341 },
  { id:13, name:"Rijksmuseum", city:"Amsterdam", country:"Netherlands", continent:"Europe", emoji:"🏛️", category:"art", wheelchair:5, visual:5, hearing:5, cognitive:5, tags:["Sensory Tours","Sign Language","Braille"], desc:"Exemplary accessibility. Sensory-friendly tours, touch collections, induction loops, sign language shows.", rating:4.9, reviews:1456 },
  { id:14, name:"Dubrovnik Old Town", city:"Dubrovnik", country:"Croatia", continent:"Europe", emoji:"🏰", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Cobblestone Warning","Cable Car","Partial Access"], desc:"Historic cobblestones limit wheelchair access but accessible cable car offers stunning panoramic views.", rating:4.2, reviews:567 },
  { id:15, name:"Auschwitz-Birkenau", city:"Oświęcim", country:"Poland", continent:"Europe", emoji:"🕊️", category:"history", wheelchair:4, visual:4, hearing:4, cognitive:3, tags:["Paved Paths","Audio Guides","Advance Booking"], desc:"Mostly paved, manual wheelchairs available free, advance accessibility booking recommended.", rating:4.6, reviews:789 },
  { id:16, name:"Great Wall of China", city:"Beijing", country:"China", continent:"Asia", emoji:"🧱", category:"history", wheelchair:3, visual:3, hearing:4, cognitive:3, tags:["Cable Car","Accessible Sections","Audio Guide"], desc:"Mutianyu section: cable car + chairlift, some paved sections. Not fully wheelchair accessible but partial.", rating:4.5, reviews:1892 },
  { id:17, name:"Taj Mahal", city:"Agra", country:"India", continent:"Asia", emoji:"🕌", category:"landmark", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Free Entry","Golf Buggy","Raised Paths"], desc:"Free disabled entry, golf buggy from gate to monument, raised accessible path, battery car service.", rating:4.9, reviews:2567 },
  { id:18, name:"Angkor Wat", city:"Siem Reap", country:"Cambodia", continent:"Asia", emoji:"🛕", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Partial Access","Tuk-Tuk","Level Courtyards"], desc:"Lower courtyards accessible, tuk-tuks widely available. Upper levels have steep stairs—partial access.", rating:4.4, reviews:987 },
  { id:19, name:"Fushimi Inari Shrine", city:"Kyoto", country:"Japan", continent:"Asia", emoji:"⛩️", category:"cultural", wheelchair:3, visual:4, hearing:4, cognitive:3, tags:["Paved Lower Path","Audio Guide","Tactile Map"], desc:"Lower torii gate trail fully paved, audio guides, tactile ground markers. Upper mountain trail is steep.", rating:4.7, reviews:1345 },
  { id:20, name:"Petronas Towers", city:"Kuala Lumpur", country:"Malaysia", continent:"Asia", emoji:"🏙️", category:"landmark", wheelchair:5, visual:4, hearing:4, cognitive:5, tags:["Full Lift Access","Audio Tour","Accessible Skybridge"], desc:"Fully accessible skybridge and observation deck, comprehensive audio tours, wheelchair-friendly throughout.", rating:4.8, reviews:1234 },
  { id:21, name:"Burj Khalifa", city:"Dubai", country:"UAE", continent:"Asia", emoji:"🏗️", category:"landmark", wheelchair:5, visual:5, hearing:5, cognitive:5, tags:["World Class Access","Braille","Sign Language"], desc:"World-class accessibility. All lifts, Braille signage throughout, sign language tours available.", rating:4.9, reviews:2100 },
  { id:22, name:"Marina Bay Sands", city:"Singapore", country:"Singapore", continent:"Asia", emoji:"🏊", category:"landmark", wheelchair:5, visual:4, hearing:4, cognitive:5, tags:["Full Access","Infinity Pool","Accessible Rooms"], desc:"Exceptional accessibility. Infinity pool accessible, all public areas ramped, accessible hotel rooms available.", rating:4.8, reviews:1890 },
  { id:23, name:"Hagia Sophia", city:"Istanbul", country:"Turkey", continent:"Asia", emoji:"🕌", category:"history", wheelchair:3, visual:3, hearing:3, cognitive:3, tags:["Partial Access","Audio Guide","Level Entry"], desc:"Level main entrance, audio guides. Some interior areas have uneven marble floors—limited but possible.", rating:4.6, reviews:1123 },
  { id:24, name:"Dead Sea", city:"Ein Bokek", country:"Israel", continent:"Asia", emoji:"🌊", category:"nature", wheelchair:4, visual:4, hearing:5, cognitive:5, tags:["Accessible Beach","Floating!","Medical Facilities"], desc:"Accessible beach entry, floating is effortless for all—unique equaliser experience. Medical facilities onsite.", rating:4.7, reviews:789 },
  { id:25, name:"Petra", city:"Ma'an", country:"Jordan", continent:"Asia", emoji:"🏜️", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Horse Carriage","Partial Access","Audio Guide"], desc:"Horse carriage to Treasury available. Siq (gorge) partially accessible. Rugged terrain—plan carefully.", rating:4.5, reviews:876 },
  { id:26, name:"Terracotta Army", city:"Xi'an", country:"China", continent:"Asia", emoji:"⚔️", category:"history", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Ramped Pits","Audio Guide","Accessible Viewing"], desc:"Ramped access to all three pits, viewing platforms wheelchair accessible, comprehensive audio guides.", rating:4.8, reviews:1567 },
  { id:27, name:"Jeju Island", city:"Jeju", country:"South Korea", continent:"Asia", emoji:"🌋", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Accessible Trails","Beach Wheelchairs","Barrier-Free"], desc:"Dedicated barrier-free tourism program. Beach wheelchairs free, accessible lava tube tours available.", rating:4.7, reviews:987 },
  { id:28, name:"Forbidden City", city:"Beijing", country:"China", continent:"Asia", emoji:"🏯", category:"history", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Ramped Gates","Electric Cart","Audio Guide"], desc:"Major gates ramped, electric carts for mobility-limited visitors, audio guides in multiple languages.", rating:4.7, reviews:2345 },
  { id:29, name:"Tokyo Disneyland", city:"Tokyo", country:"Japan", continent:"Asia", emoji:"🎡", category:"entertainment", wheelchair:5, visual:5, hearing:5, cognitive:5, tags:["Full Access","Guest Support","Sign Language Shows"], desc:"Comprehensive accessibility guide, wheelchair-accessible all rides, sign language shows, sensory accommodations.", rating:4.9, reviews:3456 },
  { id:30, name:"Sheikh Zayed Mosque", city:"Abu Dhabi", country:"UAE", continent:"Asia", emoji:"🕌", category:"landmark", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Full Access","Wheelchair Loan","Free Entry"], desc:"World-class access. Free entry, wheelchair loan, ramps throughout, accessible ablution facilities.", rating:4.9, reviews:1456 },
  { id:31, name:"Grand Canyon", city:"Arizona", country:"USA", continent:"North America", emoji:"🏜️", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Rim Trail","Free Shuttle","Audio Description"], desc:"Paved 13-mile South Rim Trail fully wheelchair accessible. Free accessible shuttle, audio-described views.", rating:4.9, reviews:2890 },
  { id:32, name:"Niagara Falls", city:"Ontario", country:"Canada", continent:"North America", emoji:"💧", category:"nature", wheelchair:5, visual:4, hearing:4, cognitive:5, tags:["Observation Deck","Accessible Boat","Tactile Exhibits"], desc:"Fully paved promenade, accessible Hornblower boat tour, tactile falls model at visitor centre.", rating:4.8, reviews:2341 },
  { id:33, name:"Statue of Liberty", city:"New York", country:"USA", continent:"North America", emoji:"🗽", category:"landmark", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Accessible Ferry","Pedestal Lift","Audio Tour"], desc:"Accessible ferry, lift to pedestal level, ranger-led audio tours, sign language programs available.", rating:4.7, reviews:1987 },
  { id:34, name:"Smithsonian Museums", city:"Washington D.C.", country:"USA", continent:"North America", emoji:"🏛️", category:"art", wheelchair:5, visual:5, hearing:5, cognitive:5, tags:["Free Entry","Full Access","Sign Language"], desc:"Free entry, fully accessible, sign language tours, tactile exhibits, audio descriptions—world standard.", rating:4.9, reviews:3100 },
  { id:35, name:"Yellowstone National Park", city:"Wyoming", country:"USA", continent:"North America", emoji:"🌋", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Accessible Boardwalks","Old Faithful","Audio Guides"], desc:"Old Faithful fully accessible, boardwalk geysers wheelchair-friendly, accessibility guide downloadable.", rating:4.8, reviews:1678 },
  { id:36, name:"Walt Disney World", city:"Orlando", country:"USA", continent:"North America", emoji:"🏰", category:"entertainment", wheelchair:5, visual:5, hearing:5, cognitive:5, tags:["DAS Pass","Quiet Hours","Full Access"], desc:"Industry-leading accessibility. DAS pass, quiet hours, all rides have accessibility options, sign language shows.", rating:4.9, reviews:4500 },
  { id:37, name:"Golden Gate Bridge", city:"San Francisco", country:"USA", continent:"North America", emoji:"🌉", category:"landmark", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Accessible Path","Audio Guide","Vista Points"], desc:"East sidewalk fully accessible, audio guide app, accessible parking at both ends, scenic vista viewpoints.", rating:4.8, reviews:1890 },
  { id:38, name:"Banff National Park", city:"Alberta", country:"Canada", continent:"North America", emoji:"🏔️", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:5, tags:["Accessible Trails","Gondola","Lake Louise"], desc:"Lake Louise accessible trail, Gondola wheelchair accessible, multiple paved accessible lakeside trails.", rating:4.8, reviews:1123 },
  { id:39, name:"CN Tower", city:"Toronto", country:"Canada", continent:"North America", emoji:"🗼", category:"landmark", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Full Lift Access","Glass Floor","Accessible Dining"], desc:"All levels fully accessible, glass floor area accessible, restaurant accessible, priority disability queuing.", rating:4.7, reviews:1234 },
  { id:40, name:"Chichen Itza", city:"Yucatán", country:"Mexico", continent:"North America", emoji:"🏛️", category:"history", wheelchair:3, visual:3, hearing:3, cognitive:3, tags:["Flat Grounds","Audio Guide","Shade Stops"], desc:"Flat grounds accessible, pyramid not climbable (good for all). Audio guides, shaded rest areas.", rating:4.6, reviews:1234 },
  { id:41, name:"Christ the Redeemer", city:"Rio de Janeiro", country:"Brazil", continent:"South America", emoji:"✝️", category:"landmark", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Accessible Train","Lift to Statue","Free for Disabled"], desc:"Cog train accessible, lift to Christ's base, free entry for disabled visitors + one companion.", rating:4.8, reviews:2123 },
  { id:42, name:"Iguazu Falls", city:"Misiones", country:"Argentina", continent:"South America", emoji:"💧", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Accessible Walkways","Electric Buggy","Both Sides"], desc:"Accessible walkways on both Argentine and Brazilian sides. Electric buggy service, accessible viewing platforms.", rating:4.9, reviews:1678 },
  { id:43, name:"Machu Picchu", city:"Cusco", country:"Peru", continent:"South America", emoji:"🏔️", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Partial Access","Train Access","Adapted Route"], desc:"Limited wheelchair access—adapted lower route exists. Train from Cusco accessible. Pre-book disability permit.", rating:4.4, reviews:1456 },
  { id:44, name:"Salar de Uyuni", city:"Potosí", country:"Bolivia", continent:"South America", emoji:"🧂", category:"nature", wheelchair:4, visual:3, hearing:4, cognitive:4, tags:["Flat Surface","4WD Access","Unique Experience"], desc:"World's largest salt flat—virtually entirely flat. 4WD vehicle tours easily accommodate mobility aids.", rating:4.7, reviews:789 },
  { id:45, name:"Galápagos Islands", city:"Santa Cruz", country:"Ecuador", continent:"South America", emoji:"🐢", category:"nature", wheelchair:3, visual:3, hearing:4, cognitive:4, tags:["Accessible Boats","Beach Wheelchairs","Guide Assistance"], desc:"Some islands have accessible trails. Beach wheelchairs available, accessible boat gangways on select tours.", rating:4.7, reviews:876 },
  { id:46, name:"Pyramids of Giza", city:"Cairo", country:"Egypt", continent:"Africa", emoji:"🔺", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:3, tags:["Camel Alternative","Audio Guide","Accessible Viewing"], desc:"Interior narrow—not suitable for wheelchairs. Exterior viewing, camel tours, accessible viewing areas around site.", rating:4.7, reviews:2345 },
  { id:47, name:"Serengeti National Park", city:"Arusha", country:"Tanzania", continent:"Africa", emoji:"🦁", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["4WD Safari","Accessible Camps","Private Vehicle"], desc:"Game drives by 4WD accommodate most mobility aids. Accessible luxury camps available. Private vehicle recommended.", rating:4.9, reviews:1234 },
  { id:48, name:"Victoria Falls", city:"Livingstone", country:"Zambia", continent:"Africa", emoji:"💧", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Accessible Viewpoints","Paved Paths","Helicopter Option"], desc:"Main viewing trail largely paved. Helicopter flights offer spectacular accessible aerial views.", rating:4.8, reviews:987 },
  { id:49, name:"Table Mountain", city:"Cape Town", country:"South Africa", continent:"Africa", emoji:"🏔️", category:"nature", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Accessible Cable Car","Top Paths","Stunning Views"], desc:"Fully accessible cable car, rotating floor car!, some paved summit paths, outstanding views for all.", rating:4.8, reviews:1567 },
  { id:50, name:"Kruger National Park", city:"Mpumalanga", country:"South Africa", continent:"Africa", emoji:"🐘", category:"nature", wheelchair:4, visual:4, hearing:5, cognitive:4, tags:["Accessible Camps","4WD Drives","Rest Camps"], desc:"Multiple accessible rest camps, 4WD game drives accommodate wheelchairs, accessible ablutions at major camps.", rating:4.8, reviews:1123 },
  { id:51, name:"Sydney Opera House", city:"Sydney", country:"Australia", continent:"Oceania", emoji:"🎭", category:"architecture", wheelchair:5, visual:5, hearing:5, cognitive:4, tags:["Full Access","Audio Described","Hearing Loops"], desc:"Exemplary. Lifts throughout, audio-described tours, hearing loops in all theatres, companion card accepted.", rating:4.9, reviews:2567 },
  { id:52, name:"Great Barrier Reef", city:"Cairns", country:"Australia", continent:"Oceania", emoji:"🐠", category:"nature", wheelchair:4, visual:3, hearing:4, cognitive:4, tags:["Accessible Boats","Semi-Sub","Glass Bottom"], desc:"Semi-submarine and glass bottom boat options give reef views without diving. Accessible pontoon platform.", rating:4.8, reviews:1890 },
  { id:53, name:"Uluru (Ayers Rock)", city:"Northern Territory", country:"Australia", continent:"Oceania", emoji:"🪨", category:"cultural", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Accessible Base Walk","Sunrise Viewing","Cultural Tour"], desc:"Fully accessible 10km base walk, accessible sunrise viewing area, Cultural Centre accessible, ranger talks.", rating:4.8, reviews:1345 },
  { id:54, name:"Milford Sound", city:"Fiordland", country:"New Zealand", continent:"Oceania", emoji:"🌊", category:"nature", wheelchair:5, visual:4, hearing:4, cognitive:4, tags:["Accessible Cruise","Flat Dock","Discovery Centre"], desc:"Accessible cruise ships, flat dock, accessible Discovery Centre. One of NZ's top accessible experiences.", rating:4.9, reviews:1123 },
  { id:55, name:"Bondi Beach", city:"Sydney", country:"Australia", continent:"Oceania", emoji:"🏄", category:"nature", wheelchair:5, visual:4, hearing:5, cognitive:5, tags:["Beach Wheelchairs","Promenade","Surf Lessons"], desc:"Free beach wheelchair loan, paved coastal walk, adaptive surf lessons available, accessible amenities.", rating:4.7, reviews:1567 },
  { id:56, name:"Hobbiton Movie Set", city:"Matamata", country:"New Zealand", continent:"Oceania", emoji:"🧙", category:"entertainment", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["Paved Paths","Golf Cart Option","Audio Tour"], desc:"Mostly paved, golf carts for those unable to walk full tour, audio tour available, accessible facilities.", rating:4.8, reviews:1234 },
  { id:57, name:"Northern Lights (Tromsø)", city:"Tromsø", country:"Norway", continent:"Europe", emoji:"🌌", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:5, tags:["Accessible Tours","Cable Car","Viewing Decks"], desc:"Accessible cable car to aurora viewing deck. Tour operators with accessible vehicles for countryside viewing.", rating:4.9, reviews:1234 },
  { id:58, name:"ABBA Museum", city:"Stockholm", country:"Sweden", continent:"Europe", emoji:"🎵", category:"entertainment", wheelchair:5, visual:4, hearing:5, cognitive:4, tags:["Full Access","Induction Loop","Audio Guides"], desc:"Fully accessible, comprehensive audio guides, induction loops, interactive exhibits accessible to all.", rating:4.7, reviews:876 },
  { id:59, name:"Lego House", city:"Billund", country:"Denmark", continent:"Europe", emoji:"🧱", category:"entertainment", wheelchair:5, visual:4, hearing:4, cognitive:5, tags:["Full Access","Sensory Areas","Quiet Rooms"], desc:"Specifically designed accessible, sensory areas, quiet rooms, lift access all floors—exceptional family destination.", rating:4.9, reviews:987 },
  { id:60, name:"Budapest Thermal Baths", city:"Budapest", country:"Hungary", continent:"Europe", emoji:"♨️", category:"wellness", wheelchair:4, visual:4, hearing:4, cognitive:5, tags:["Accessible Changing","Ramp Entry","Therapeutic"], desc:"Széchenyi Baths fully accessible, ramp pool entry, accessible changing rooms, therapeutically beneficial.", rating:4.7, reviews:1123 },
  { id:61, name:"Wadi Rum Desert", city:"Aqaba", country:"Jordan", continent:"Asia", emoji:"🏜️", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["4WD Jeep","Glamping","Stargazing"], desc:"4WD jeep tours can accommodate most mobility aids. Accessible glamping available. Unparalleled stargazing.", rating:4.7, reviews:678 },
  { id:62, name:"Dead Sea Scrolls Museum", city:"Jerusalem", country:"Israel", continent:"Asia", emoji:"📜", category:"history", wheelchair:5, visual:5, hearing:4, cognitive:4, tags:["Full Access","Audio Descriptions","Tactile Models"], desc:"Israel Museum fully accessible, superb audio descriptions of scrolls, tactile 2nd Temple model.", rating:4.8, reviews:876 },
  { id:63, name:"Maldives Resorts", city:"Malé", country:"Maldives", continent:"Asia", emoji:"🏝️", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:5, tags:["Accessible Villas","Seaplane","Snorkelling Aid"], desc:"Many luxury resorts have accessible villas, seaplane transfers. Swimming pool lifts. Check per resort.", rating:4.8, reviews:1567 },
  { id:64, name:"Kerala Backwaters", city:"Alleppey", country:"India", continent:"Asia", emoji:"🚢", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:5, tags:["Accessible Houseboat","Waterway Cruise","Serene"], desc:"Accessible houseboat cruises available. Calm waters, ground-level boarding with assistance. Incredibly serene.", rating:4.7, reviews:876 },
  { id:65, name:"Ha Long Bay", city:"Quảng Ninh", country:"Vietnam", continent:"Asia", emoji:"🚢", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Cruise Boats","Accessible Cabins","Kayaking Aid"], desc:"Select cruises offer accessible cabins. Kayaking assistance available. Cave visits may have steps.", rating:4.7, reviews:1123 },
  { id:66, name:"Cappadocia", city:"Nevşehir", country:"Turkey", continent:"Asia", emoji:"🎈", category:"nature", wheelchair:2, visual:4, hearing:4, cognitive:3, tags:["Hot Air Balloon","Accessible Hotel","Valley Views"], desc:"Hot air balloons can accommodate some disabilities. Valley viewpoints accessible by vehicle. Cave hotels vary.", rating:4.6, reviews:987 },
  { id:67, name:"Borobudur", city:"Magelang", country:"Indonesia", continent:"Asia", emoji:"🛕", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Electric Buggy","Lower Terraces","Sunrise Access"], desc:"Electric buggy to base, lower terraces accessible. Upper stupa levels require steep steps.", rating:4.4, reviews:678 },
  { id:68, name:"Bali Rice Terraces", city:"Tegallalang", country:"Indonesia", continent:"Asia", emoji:"🌾", category:"nature", wheelchair:2, visual:4, hearing:4, cognitive:4, tags:["Viewing Platform","Cafe Access","Scenic Views"], desc:"Upper viewing cafes accessible by car with stunning views. Walking terraces are steep and narrow.", rating:4.5, reviews:876 },
  { id:69, name:"Samarkand Registan", city:"Samarkand", country:"Uzbekistan", continent:"Asia", emoji:"🕌", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Paved Square","Audio Guide","Evening Show"], desc:"Main Registan square paved and wheelchair accessible. Madrasah interiors have some steps. Audio guides available.", rating:4.7, reviews:567 },
  { id:70, name:"Angkor Thom", city:"Siem Reap", country:"Cambodia", continent:"Asia", emoji:"🛕", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Tuk-Tuk","Level Entry","Guided Tour"], desc:"Flat bayon area partially accessible by tuk-tuk. Some raised walkways. Guide assistance recommended.", rating:4.3, reviews:765 },
  { id:71, name:"Serengeti Migration", city:"Arusha", country:"Tanzania", continent:"Africa", emoji:"🦓", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["4WD Safari","Accessible Camps","River Crossing"], desc:"Annual wildebeest migration viewable from 4WD vehicles. Accessible luxury tented camps available.", rating:4.9, reviews:987 },
  { id:72, name:"Okavango Delta", city:"Maun", country:"Botswana", continent:"Africa", emoji:"🛶", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Mokoro Canoe","Accessible Camp","Wildlife"], desc:"Mokoro (dugout canoe) accessible with assistance. Luxury camps with accessible rooms. Game drives by 4WD.", rating:4.8, reviews:678 },
  { id:73, name:"Luxor Temples", city:"Luxor", country:"Egypt", continent:"Africa", emoji:"🏛️", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:3, tags:["Paved Paths","Audio Guide","Evening Show"], desc:"Paved paths between main sites, audio guides, sound-and-light show accessible. Some sites have uneven floors.", rating:4.6, reviews:876 },
  { id:74, name:"Sossusvlei Dunes", city:"Namib-Naukluft", country:"Namibia", continent:"Africa", emoji:"🏜️", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["4WD Access","Deadvlei","Viewpoints"], desc:"4WD shuttles to Deadvlei vlei floor area accessible. Dune climbing not possible for wheelchairs.", rating:4.6, reviews:456 },
  { id:75, name:"Marrakech Medina", city:"Marrakech", country:"Morocco", continent:"Africa", emoji:"🕌", category:"cultural", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Narrow Lanes","Private Guide","Riads Available"], desc:"Narrow lanes challenging. Private guides invaluable. Some accessible riads available. Plan carefully.", rating:4.2, reviews:876 },
  { id:76, name:"Waitomo Glowworm Caves", city:"Waikato", country:"New Zealand", continent:"Oceania", emoji:"✨", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Boat Glowworms","Partial Access","Magical"], desc:"Boat ride through glowworm caves is accessible. Some walking sections with steps—check ahead.", rating:4.7, reviews:876 },
  { id:77, name:"Whitsunday Islands", city:"Queensland", country:"Australia", continent:"Oceania", emoji:"🏝️", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Accessible Boat","Whitehaven Beach","Snorkelling Aid"], desc:"Accessible sailing vessels, Whitehaven Beach accessible from boat, snorkelling assistance available.", rating:4.7, reviews:987 },
  { id:78, name:"Bora Bora Lagoon", city:"Bora Bora", country:"French Polynesia", continent:"Oceania", emoji:"🏝️", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:5, tags:["Overwater Bungalow","Accessible Resort","Lagoon Tour"], desc:"Many overwater bungalows have accessible pathways. Lagoon tours accessible. Stunning therapeutic environment.", rating:4.8, reviews:876 },
  { id:79, name:"Prague Castle", city:"Prague", country:"Czech Republic", continent:"Europe", emoji:"🏰", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:3, tags:["Cobblestone Warning","Accessible Route","Audio Guide"], desc:"Dedicated accessible route avoiding steep lanes. Audio guide covers main highlights. Old Town cobblestones tricky.", rating:4.5, reviews:876 },
  { id:80, name:"Tallinn Old Town", city:"Tallinn", country:"Estonia", continent:"Europe", emoji:"🏰", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Cobblestone Some","Accessible Museum","Audio App"], desc:"Some accessible routes through old town, excellent Tallinn access app, accessible medieval museums.", rating:4.4, reviews:567 },
  { id:81, name:"Amazon Rainforest", city:"Manaus", country:"Brazil", continent:"South America", emoji:"🌿", category:"nature", wheelchair:2, visual:3, hearing:4, cognitive:3, tags:["Accessible Lodges","River Boats","Guided Experience"], desc:"Select accessible eco-lodges with ramps, accessible river boat tours. Jungle trails are challenging.", rating:4.3, reviews:456 },
  { id:82, name:"Torres del Paine", city:"Patagonia", country:"Chile", continent:"South America", emoji:"🏔️", category:"nature", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Accessible Viewpoints","Accessible Lodge","Van Tours"], desc:"Some viewpoints accessible by van tour. Accessible lodges available. Main trekking trails are rugged.", rating:4.5, reviews:456 },
  { id:83, name:"Cartagena Old City", city:"Cartagena", country:"Colombia", continent:"South America", emoji:"🏰", category:"history", wheelchair:3, visual:3, hearing:3, cognitive:4, tags:["Cobblestone Warning","Golf Cart","Accessible Hotels"], desc:"Some cobblestone streets. Golf cart city tours popular option. Accessible hotel availability improving.", rating:4.4, reviews:678 },
  { id:84, name:"Patagonia Glacier", city:"El Calafate", country:"Argentina", continent:"South America", emoji:"🏔️", category:"nature", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Perito Moreno Walkway","Accessible Glacier","Boat Tour"], desc:"Perito Moreno Glacier walkways partially accessible. Boat tours to glacier front accessible with assistance.", rating:4.7, reviews:678 },
  { id:85, name:"Fiji Islands", city:"Nadi", country:"Fiji", continent:"Oceania", emoji:"🌺", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:5, tags:["Accessible Resorts","Snorkelling Aid","Calm Waters"], desc:"Several accessible resorts, calm lagoon snorkelling with assistance, accessible boat tours to islands.", rating:4.7, reviews:789 },
  { id:86, name:"Jaipur Pink City", city:"Jaipur", country:"India", continent:"Asia", emoji:"🏯", category:"history", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Rickshaw Tours","Accessible Forts","Elephant Alt"], desc:"Electric rickshaw tours navigable. Amber Fort has jeep access. Hawa Mahal exterior accessible.", rating:4.5, reviews:987 },
  { id:87, name:"Havana Old Town", city:"Havana", country:"Cuba", continent:"North America", emoji:"🎺", category:"cultural", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Classic Cars","Partial Access","Guide Recommended"], desc:"Uneven cobblestones challenge wheelchairs. Classic car tours offer unique accessible sightseeing.", rating:4.1, reviews:456 },
  { id:88, name:"Bioluminescent Bay", city:"Vieques", country:"Puerto Rico", continent:"North America", emoji:"✨", category:"nature", wheelchair:3, visual:4, hearing:4, cognitive:4, tags:["Kayak Tour","Electric Boat","Magical Night"], desc:"Electric boat tours accessible for most. Kayaking also available—guide assistance provided for transfers.", rating:4.7, reviews:567 },
  { id:89, name:"Pitons, St Lucia", city:"Soufrière", country:"Saint Lucia", continent:"North America", emoji:"🌋", category:"nature", wheelchair:2, visual:4, hearing:4, cognitive:3, tags:["Scenic Drive","Accessible Hotel","Mud Baths"], desc:"Pitons best viewed from accessible boat tours or scenic drives. Some accessible resort facilities nearby.", rating:4.5, reviews:456 },
  { id:90, name:"Trans-Siberian Railway", city:"Moscow-Vladivostok", country:"Russia", continent:"Europe", emoji:"🚂", category:"adventure", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Train Journey","Accessible Compartment","Epic Route"], desc:"Special accessible compartments on some routes. Most epic accessible overland journey on earth. Pre-book.", rating:4.3, reviews:345 },
  { id:91, name:"Red Square", city:"Moscow", country:"Russia", continent:"Europe", emoji:"⭐", category:"landmark", wheelchair:3, visual:3, hearing:3, cognitive:3, tags:["Open Square","Accessible Exterior","Audio Guide"], desc:"Open cobbled square accessible. St Basil's exterior viewable. Some interior restrictions for mobility aids.", rating:4.4, reviews:876 },
  { id:92, name:"Gobi Desert", city:"Ömnögovi", country:"Mongolia", continent:"Asia", emoji:"🐫", category:"nature", wheelchair:2, visual:3, hearing:4, cognitive:3, tags:["Jeep Tours","Ger Camps","Dune Views"], desc:"Jeep tours accessible with assistance. Some ger (yurt) camps have low-step entry. Unique accessible camping.", rating:4.3, reviews:345 },
  { id:93, name:"Sigiriya Lion Rock", city:"Dambulla", country:"Sri Lanka", continent:"Asia", emoji:"🦁", category:"history", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Base Museum","Gardens","Viewpoints"], desc:"Climb not accessible. Base museum, water gardens and outer grounds accessible. Great for partial visit.", rating:4.3, reviews:678 },
  { id:94, name:"Chobe River Safari", city:"Kasane", country:"Botswana", continent:"Africa", emoji:"🐘", category:"nature", wheelchair:4, visual:4, hearing:4, cognitive:4, tags:["River Safari","Accessible Boat","Elephant Watching"], desc:"Accessible boat river safaris, best elephant watching in Africa—all from seated river position.", rating:4.8, reviews:567 },
  { id:95, name:"Bwindi Gorilla Trek", city:"Bwindi", country:"Uganda", continent:"Africa", emoji:"🦍", category:"nature", wheelchair:1, visual:2, hearing:3, cognitive:3, tags:["Habituation Alternative","Lodge Access","Donation Program"], desc:"Gorilla trekking is rugged jungle terrain. Some habituated groups closer to forest edge—ask guides.", rating:4.5, reviews:345 },
  { id:96, name:"Mount Kilimanjaro Base", city:"Moshi", country:"Tanzania", continent:"Africa", emoji:"🏔️", category:"nature", wheelchair:1, visual:2, hearing:3, cognitive:2, tags:["Base Camp","Accessible Lodge","Scenic Views"], desc:"Summit climb not accessible, but Machame Gate viewpoints accessible by 4WD. Accessible lodges at base.", rating:4.2, reviews:456 },
  { id:97, name:"Zanzibar Stone Town", city:"Zanzibar", country:"Tanzania", continent:"Africa", emoji:"🏝️", category:"cultural", wheelchair:2, visual:3, hearing:3, cognitive:3, tags:["Narrow Alleys","Spice Tours","Beach Access"], desc:"Narrow stone alleys are challenging. Beach hotels more accessible. Spice farm tours manageable by car.", rating:4.3, reviews:567 },
  { id:98, name:"Jerash Roman Ruins", city:"Jerash", country:"Jordan", continent:"Asia", emoji:"🏛️", category:"history", wheelchair:3, visual:4, hearing:3, cognitive:3, tags:["Paved Cardo","Audio Guide","Accessible Sections"], desc:"Main Cardo Maximus paved and accessible. Some side ruins have uneven ground. Audio guides available.", rating:4.5, reviews:567 },
  { id:99, name:"Carnaval Rio", city:"Rio de Janeiro", country:"Brazil", continent:"South America", emoji:"🎭", category:"cultural", wheelchair:3, visual:4, hearing:4, cognitive:3, tags:["Reserved Sections","Accessible Viewing","Sensory Alert"], desc:"Reserved wheelchair sections at Sambadrome. Note: very loud and stimulating—sensory preparation advised.", rating:4.5, reviews:789 },
  { id:100, name:"Angkor Wat Sunrise", city:"Siem Reap", country:"Cambodia", continent:"Asia", emoji:"🌅", category:"cultural", wheelchair:2, visual:4, hearing:4, cognitive:3, tags:["Tuk-Tuk","Reflection Pool","Guided Tour"], desc:"Accessible by tuk-tuk. Reflection pool area relatively flat. Pre-dawn start requires advance guide planning.", rating:4.6, reviews:1234 },
];

const CONTINENTS = ["All", "Europe", "Asia", "North America", "South America", "Africa", "Oceania"];
const CATEGORIES = ["all", "landmark", "history", "art", "nature", "cultural", "architecture", "entertainment", "wellness", "adventure"];
const DISABILITY_TYPES = [
  { id: "wheelchair", label: "Mobility", icon: "♿", color: "#34d399" },
  { id: "visual", label: "Visual", icon: "👁", color: "#60a5fa" },
  { id: "hearing", label: "Hearing", icon: "👂", color: "#f472b6" },
  { id: "cognitive", label: "Cognitive", icon: "🧠", color: "#fb923c" },
];
const SCORE_LABELS = { 5: "Excellent", 4: "Very Good", 3: "Good", 2: "Limited", 1: "Minimal" };
const SCORE_COLORS = { 5: "#34d399", 4: "#60a5fa", 3: "#fbbf24", 2: "#fb923c", 1: "#ef4444" };

const ScoreBar = ({ score, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
    <div style={{ flex: 1, height: 5, background: "rgba(255,255,255,0.07)", borderRadius: 99, overflow: "hidden" }}>
      <div style={{ width: `${score * 20}%`, height: "100%", background: color, borderRadius: 99, transition: "width 0.8s cubic-bezier(.34,1.56,.64,1)" }} />
    </div>
    <span style={{ fontSize: 10, color: color, minWidth: 52, fontFamily: "monospace", letterSpacing: "0.5px" }}>{SCORE_LABELS[score]}</span>
  </div>
);

const Stars = ({ rating, size = 11 }) => (
  <span style={{ color: "#fbbf24", fontSize: size, letterSpacing: 1 }}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
  </span>
);

function DestCard({ d, onClick, saved, onSave }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => onClick(d)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
        border: `1px solid ${hovered ? "rgba(52,211,153,0.25)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 18, overflow: "hidden", cursor: "pointer",
        transition: "all 0.25s cubic-bezier(.34,1.56,.64,1)",
        transform: hovered ? "translateY(-3px)" : "none",
        display: "flex", flexDirection: "column",
      }}
    >
      <div style={{ background: "linear-gradient(135deg, #0f1e2e, #1a2a3a)", padding: "22px 20px 16px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span style={{ fontSize: 40 }}>{d.emoji}</span>
          <button
            onClick={e => { e.stopPropagation(); onSave(d.id); }}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: saved ? "#fbbf24" : "#334155", transition: "color 0.2s", lineHeight: 1 }}
          >
            {saved ? "♥" : "♡"}
          </button>
        </div>
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.3px", marginBottom: 2 }}>{d.name}</div>
          <div style={{ fontSize: 11, color: "#475569", fontFamily: "monospace", letterSpacing: "1px" }}>{d.city} · {d.country}</div>
        </div>
        <div style={{ position: "absolute", top: 14, right: 44, background: "rgba(0,0,0,0.4)", borderRadius: 6, padding: "3px 8px" }}>
          <span style={{ fontSize: 10, color: "#64748b", textTransform: "capitalize", fontFamily: "monospace" }}>{d.continent}</span>
        </div>
      </div>
      <div style={{ padding: "14px 20px 18px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Stars rating={d.rating} />
          <span style={{ fontSize: 12, fontWeight: 700, color: "#fbbf24" }}>{d.rating}</span>
          <span style={{ fontSize: 10, color: "#334155", fontFamily: "monospace" }}>({d.reviews.toLocaleString()})</span>
        </div>
        <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6, margin: 0 }}>{d.desc}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: "auto" }}>
          {DISABILITY_TYPES.map(dt => (
            <div key={dt.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, minWidth: 16 }}>{dt.icon}</span>
              <ScoreBar score={d[dt.id]} color={dt.color} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
          {d.tags.slice(0, 2).map(t => (
            <span key={t} style={{ fontSize: 9, padding: "3px 8px", borderRadius: 99, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", color: "#34d399", letterSpacing: "0.3px", fontFamily: "monospace" }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Modal({ d, onClose, onPlanTrip, saved, onSave }) {
  if (!d) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#0b1420", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, width: "100%", maxWidth: 620, maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ background: "linear-gradient(135deg, #0f1e2e 0%, #162030 100%)", padding: "32px 32px 24px", position: "relative", borderRadius: "24px 24px 0 0" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, color: "#94a3b8", cursor: "pointer", width: 32, height: 32, fontSize: 14 }}>✕</button>
          <div style={{ fontSize: 60, marginBottom: 12 }}>{d.emoji}</div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.8px", color: "#f8fafc", marginBottom: 4 }}>{d.name}</div>
          <div style={{ fontSize: 13, color: "#475569", fontFamily: "monospace", letterSpacing: "1px", marginBottom: 10 }}>{d.city} · {d.country} · {d.continent}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Stars rating={d.rating} size={14} />
            <span style={{ fontWeight: 700, color: "#fbbf24", fontSize: 14 }}>{d.rating}</span>
            <span style={{ color: "#334155", fontSize: 12, fontFamily: "monospace" }}>({d.reviews.toLocaleString()} verified reviews)</span>
            <button onClick={() => onSave(d.id)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", fontSize: 20, color: saved ? "#fbbf24" : "#475569" }}>{saved ? "♥" : "♡"}</button>
          </div>
        </div>
        <div style={{ padding: "24px 32px 32px" }}>
          <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.75, marginBottom: 24 }}>{d.desc}</p>
          <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#334155", fontFamily: "monospace", marginBottom: 14 }}>Accessibility Ratings</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
            {DISABILITY_TYPES.map(dt => (
              <div key={dt.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 16 }}>{dt.icon}</span>
                <span style={{ fontSize: 12, color: "#64748b", minWidth: 70, fontFamily: "monospace" }}>{dt.label}</span>
                <ScoreBar score={d[dt.id]} color={dt.color} />
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#334155", fontFamily: "monospace", marginBottom: 12 }}>Accessibility Features</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
            {d.tags.map(t => (
              <span key={t} style={{ fontSize: 11, padding: "6px 12px", borderRadius: 8, background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)", color: "#34d399", fontFamily: "monospace" }}>{t}</span>
            ))}
          </div>
          <button
            onClick={() => onPlanTrip(d)}
            style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #34d399, #06b6d4)", color: "#000", fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: "0.3px" }}
          >
            Plan Accessible Trip with AI →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("explore");
  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState("All");
  const [category, setCategory] = useState("all");
  const [disabilityFilter, setDisabilityFilter] = useState(null);
  const [minScore, setMinScore] = useState(1);
  const [selectedDest, setSelectedDest] = useState(null);
  const [saved, setSaved] = useState([]);
  const [page, setPage] = useState(1);
  const PER_PAGE = 24;

  const [chat, setChat] = useState([{ role: "assistant", text: "Welcome to Wayfarer 🌍 I'm your global accessible travel concierge. Tell me your destination dream and accessibility needs — I'll craft a personalised, detailed plan just for you." }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => { chatRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chat]);
  useEffect(() => { setPage(1); }, [search, continent, category, disabilityFilter, minScore]);

  const filtered = useMemo(() => {
    return ALL_DESTINATIONS.filter(d => {
      const q = search.toLowerCase();
      const matchSearch = !search || d.name.toLowerCase().includes(q) || d.city.toLowerCase().includes(q) || d.country.toLowerCase().includes(q);
      const matchContinent = continent === "All" || d.continent === continent;
      const matchCategory = category === "all" || d.category === category;
      const matchDisability = !disabilityFilter || d[disabilityFilter] >= minScore;
      return matchSearch && matchContinent && matchCategory && matchDisability;
    }).sort((a, b) => b.rating - a.rating);
  }, [search, continent, category, disabilityFilter, minScore]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  const toggleSave = id => setSaved(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const msg = chatInput.trim();
    setChatInput("");
    const newChat = [...chat, { role: "user", text: msg }];
    setChat(newChat);
    setChatLoading(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "concierge",
          messages: newChat.map(m => ({ role: m.role, content: m.text })),
        }),
      });
      const data = await res.json();
      setChat(p => [...p, { role: "assistant", text: data.reply || "Let me try that again — what's your travel dream?" }]);
    } catch {
      setChat(p => [...p, { role: "assistant", text: "Quick hiccup — please try again! 🙏" }]);
    }
    setChatLoading(false);
  };

  const handlePlanTrip = (d) => {
    setSelectedDest(null);
    setView("concierge");
    setChatInput(`Please create a detailed accessible travel plan for ${d.name} in ${d.city}, ${d.country}. Include transport, accommodation, and specific accessibility tips.`);
  };

  const S = {
    app: { minHeight: "100vh", background: "#070d18", color: "#e2e8f0", fontFamily: "Georgia, 'Times New Roman', serif" },
    nav: { position: "sticky", top: 0, zIndex: 200, background: "rgba(7,13,24,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", height: 60 },
    logo: { display: "flex", alignItems: "center", gap: 10 },
    logoMark: { width: 34, height: 34, background: "linear-gradient(135deg, #34d399, #06b6d4)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 },
    navBtn: active => ({ padding: "7px 14px", borderRadius: 8, border: "none", background: active ? "rgba(52,211,153,0.1)" : "transparent", color: active ? "#34d399" : "#475569", cursor: "pointer", fontSize: 12, fontFamily: "monospace", letterSpacing: "0.5px", transition: "all 0.2s" }),
    hero: { maxWidth: 860, margin: "0 auto", textAlign: "center", padding: "72px 24px 48px" },
    badge: { display: "inline-block", padding: "5px 14px", borderRadius: 99, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", color: "#34d399", fontSize: 10, letterSpacing: "2.5px", fontFamily: "monospace", marginBottom: 24 },
    h1: { fontSize: "clamp(38px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-2.5px", lineHeight: 1.05, marginBottom: 20, color: "#f8fafc" },
    accent: { background: "linear-gradient(90deg, #34d399, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
    sub: { fontSize: 16, color: "#475569", lineHeight: 1.75, maxWidth: 520, margin: "0 auto 40px", fontFamily: "ui-sans-serif, sans-serif" },
    searchWrap: { maxWidth: 580, margin: "0 auto", position: "relative" },
    searchInput: { width: "100%", padding: "16px 20px 16px 52px", background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, color: "#e2e8f0", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "ui-sans-serif, sans-serif", transition: "border-color 0.2s" },
    statBar: { display: "flex", justifyContent: "center", gap: 64, padding: "28px 24px", background: "rgba(52,211,153,0.03)", borderTop: "1px solid rgba(52,211,153,0.08)", borderBottom: "1px solid rgba(52,211,153,0.08)", flexWrap: "wrap" },
    filterArea: { maxWidth: 1200, margin: "0 auto", padding: "28px 24px 0" },
    filterRow: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 },
    chip: (active, color = "#34d399") => ({ padding: "7px 16px", borderRadius: 99, border: `1px solid ${active ? color : "rgba(255,255,255,0.07)"}`, background: active ? `${color}12` : "transparent", color: active ? color : "#475569", fontSize: 11, cursor: "pointer", fontFamily: "monospace", letterSpacing: "0.5px", transition: "all 0.2s", textTransform: "capitalize" }),
    grid: { maxWidth: 1200, margin: "24px auto 0", padding: "0 24px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 },
    chatWrap: { maxWidth: 720, margin: "0 auto", padding: "40px 24px 80px" },
    chatBox: { background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, overflow: "hidden" },
    bubble: role => ({ maxWidth: "82%", alignSelf: role === "user" ? "flex-end" : "flex-start", background: role === "user" ? "rgba(52,211,153,0.1)" : "rgba(255,255,255,0.035)", border: `1px solid ${role === "user" ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.05)"}`, borderRadius: role === "user" ? "14px 14px 3px 14px" : "14px 14px 14px 3px", padding: "11px 15px", fontSize: 13, lineHeight: 1.65, color: role === "user" ? "#bbf7d0" : "#94a3b8", fontFamily: "ui-sans-serif, sans-serif", whiteSpace: "pre-wrap" }),
  };

  const PROMPTS = [
    "I use a power wheelchair — best European cities?",
    "I'm blind — planning solo Asia trip",
    "Deaf honeymoon ideas worldwide",
    "Autism-friendly family destinations",
    "Wheelchair accessible safari Africa",
    "Beach holiday with mobility impairment",
  ];

  return (
    <div style={S.app}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: rgba(226,232,240,0.25); }
        input:focus { outline: none; border-color: rgba(52,211,153,0.5) !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 4px; }
        button { font-family: inherit; }
      `}</style>

      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.logo}>
          <div style={S.logoMark}>♾️</div>
          <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.5px", color: "#f1f5f9" }}>
            <span style={{ color: "#34d399" }}>Way</span>farer
          </span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[["explore","🌍 Explore"],["concierge","🤖 AI Concierge"],["saved","♥ Saved"],["resources","📚 Resources"]].map(([v,l]) => (
            <button key={v} style={S.navBtn(view === v)} onClick={() => setView(v)}>
              {l}{v === "saved" && saved.length > 0 ? ` (${saved.length})` : ""}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 11, color: "#1e3a4a", fontFamily: "monospace" }}>{ALL_DESTINATIONS.length} destinations</div>
      </nav>

      {/* EXPLORE */}
      {view === "explore" && (
        <>
          <div style={S.hero}>
            <div style={S.badge}>GLOBAL ACCESSIBLE TOURISM PLATFORM</div>
            <h1 style={S.h1}>
              The whole world,<br />
              <span style={S.accent}>open to everyone.</span>
            </h1>
            <p style={S.sub}>
              {ALL_DESTINATIONS.length} verified destinations across {CONTINENTS.length - 1} continents. Real accessibility ratings — not just checkbox compliance.
            </p>
            <div style={S.searchWrap}>
              <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", color: "#334155", fontSize: 18 }}>🔍</span>
              <input
                style={S.searchInput}
                placeholder="Search destinations, cities, countries..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div style={S.statBar}>
            {[["100+","Destinations"],["6","Continents"],["4","Disability Types"],["50K+","Traveller Reviews"]].map(([n,l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#34d399", letterSpacing: "-1px", marginBottom: 2 }}>{n}</div>
                <div style={{ fontSize: 10, color: "#334155", fontFamily: "monospace", letterSpacing: "1px" }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={S.filterArea}>
            <div style={{ fontSize: 9, letterSpacing: "2px", textTransform: "uppercase", color: "#334155", fontFamily: "monospace", marginBottom: 10 }}>Filter by Continent</div>
            <div style={S.filterRow}>
              {CONTINENTS.map(c => <button key={c} style={S.chip(continent === c)} onClick={() => setContinent(c)}>{c}</button>)}
            </div>
            <div style={{ fontSize: 9, letterSpacing: "2px", textTransform: "uppercase", color: "#334155", fontFamily: "monospace", marginBottom: 10, marginTop: 6 }}>Filter by Accessibility Need</div>
            <div style={S.filterRow}>
              {DISABILITY_TYPES.map(dt => (
                <button key={dt.id} style={S.chip(disabilityFilter === dt.id, dt.color)} onClick={() => setDisabilityFilter(disabilityFilter === dt.id ? null : dt.id)}>
                  {dt.icon} {dt.label}
                </button>
              ))}
              {disabilityFilter && (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: 8 }}>
                  <span style={{ fontSize: 10, color: "#475569", fontFamily: "monospace" }}>Min score:</span>
                  {[2,3,4,5].map(s => <button key={s} style={S.chip(minScore === s, SCORE_COLORS[s])} onClick={() => setMinScore(s)}>{s}+</button>)}
                </div>
              )}
            </div>
            <div style={{ fontSize: 9, letterSpacing: "2px", textTransform: "uppercase", color: "#334155", fontFamily: "monospace", marginBottom: 10, marginTop: 6 }}>Filter by Category</div>
            <div style={S.filterRow}>
              {CATEGORIES.map(c => <button key={c} style={S.chip(category === c)} onClick={() => setCategory(c)}>{c === "all" ? "All Types" : c}</button>)}
            </div>
            <div style={{ fontSize: 11, color: "#334155", fontFamily: "monospace", marginTop: 6, marginBottom: 4 }}>
              Showing {Math.min(paginated.length, filtered.length)} of {filtered.length} destinations
            </div>
          </div>

          <div style={S.grid}>
            {paginated.map(d => <DestCard key={d.id} d={d} onClick={setSelectedDest} saved={saved.includes(d.id)} onSave={toggleSave} />)}
            {filtered.length === 0 && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "80px 20px", color: "#334155", fontFamily: "monospace" }}>
                No destinations match your filters. Try broadening your search.
              </div>
            )}
          </div>
          {hasMore && (
            <div style={{ textAlign: "center", paddingBottom: 60 }}>
              <button onClick={() => setPage(p => p + 1)} style={{ padding: "12px 32px", borderRadius: 12, border: "1px solid rgba(52,211,153,0.3)", background: "rgba(52,211,153,0.06)", color: "#34d399", cursor: "pointer", fontSize: 13, fontFamily: "monospace", letterSpacing: "0.5px" }}>
                Load more destinations ({filtered.length - paginated.length} remaining)
              </button>
            </div>
          )}
        </>
      )}

      {/* AI CONCIERGE */}
      {view === "concierge" && (
        <div style={S.chatWrap}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={S.badge}>AI-POWERED · GLOBAL EXPERTISE</div>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1.5px", color: "#f8fafc", marginBottom: 10 }}>Your Travel Concierge</h2>
            <p style={{ color: "#475569", fontFamily: "ui-sans-serif, sans-serif", fontSize: 14, maxWidth: 460, margin: "0 auto" }}>Expert accessible travel advice for anywhere on earth. Wheelchair, visual, hearing, cognitive — I know it all.</p>
          </div>
          <div style={S.chatBox}>
            <div style={{ padding: "18px 22px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #34d399, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🌍</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 1 }}>Wayfarer AI Concierge</div>
                <div style={{ fontSize: 11, color: "#34d399", fontFamily: "monospace" }}>● Online — 100+ countries covered</div>
              </div>
            </div>
            <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14, minHeight: 320, maxHeight: 480, overflowY: "auto" }}>
              {chat.map((m, i) => <div key={i} style={S.bubble(m.role)}>{m.text}</div>)}
              {chatLoading && <div style={{ ...S.bubble("assistant"), color: "#334155" }}>Thinking... ✨</div>}
              <div ref={chatRef} />
            </div>
            <div style={{ padding: "14px 22px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 10 }}>
              <input
                style={{ flex: 1, padding: "11px 15px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, color: "#e2e8f0", fontSize: 13, outline: "none", fontFamily: "ui-sans-serif, sans-serif" }}
                placeholder="Ask about any destination, accessibility need, or travel challenge..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
              />
              <button onClick={sendChat} style={{ width: 42, height: 42, borderRadius: 10, border: "none", background: "linear-gradient(135deg, #34d399, #06b6d4)", color: "#000", fontSize: 18, cursor: "pointer", flexShrink: 0 }}>→</button>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16, justifyContent: "center" }}>
            {PROMPTS.map(p => (
              <button key={p} onClick={() => setChatInput(p)} style={{ padding: "7px 14px", borderRadius: 99, border: "1px solid rgba(255,255,255,0.07)", background: "transparent", color: "#475569", fontSize: 11, cursor: "pointer", fontFamily: "monospace", transition: "all 0.2s" }}
                onMouseEnter={e => { e.target.style.borderColor = "rgba(52,211,153,0.3)"; e.target.style.color = "#94a3b8"; }}
                onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.07)"; e.target.style.color = "#475569"; }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SAVED */}
      {view === "saved" && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={S.badge}>YOUR COLLECTION</div>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1.5px", color: "#f8fafc", marginBottom: 8 }}>Saved Destinations</h2>
            <p style={{ color: "#475569", fontFamily: "ui-sans-serif, sans-serif", fontSize: 14 }}>{saved.length === 0 ? "Explore and ♥ destinations to save them here." : `${saved.length} destination${saved.length !== 1 ? "s" : ""} saved.`}</p>
          </div>
          {saved.length > 0 ? (
            <>
              <div style={S.grid}>
                {ALL_DESTINATIONS.filter(d => saved.includes(d.id)).map(d => <DestCard key={d.id} d={d} onClick={setSelectedDest} saved={true} onSave={toggleSave} />)}
              </div>
              <div style={{ textAlign: "center", marginTop: 32 }}>
                <button onClick={() => { setView("concierge"); setChatInput("Create an accessible itinerary combining my saved destinations: " + ALL_DESTINATIONS.filter(d => saved.includes(d.id)).map(d => d.name).join(", ")); }}
                  style={{ padding: "14px 32px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #34d399, #06b6d4)", color: "#000", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                  Plan a Trip Combining All Saved Destinations →
                </button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🌍</div>
              <button onClick={() => setView("explore")} style={{ padding: "12px 28px", borderRadius: 12, border: "1px solid rgba(52,211,153,0.3)", background: "rgba(52,211,153,0.06)", color: "#34d399", cursor: "pointer", fontSize: 13, fontFamily: "monospace" }}>Explore Destinations</button>
            </div>
          )}
        </div>
      )}

      {/* RESOURCES */}
      {view === "resources" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={S.badge}>TRAVELLER TOOLKIT</div>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1.5px", color: "#f8fafc", marginBottom: 10 }}>
              Travel with <span style={S.accent}>confidence.</span>
            </h2>
            <p style={{ color: "#475569", fontFamily: "ui-sans-serif, sans-serif", fontSize: 14, maxWidth: 480, margin: "0 auto" }}>Every tool, guide, and resource a disabled traveller needs — in one place.</p>
          </div>

          {[
            { title: "By Disability Type", items: [
              { icon: "♿", name: "Wheelchair & Mobility Hub", desc: "Accessible route databases, ramp finders, adapted vehicle rentals, 90+ countries. Includes powered chair airline policies." },
              { icon: "👁", name: "Visual Impairment Travel", desc: "Audio-described city guides, tactile map services, blind-friendly operator directory, sighted guide service booking." },
              { icon: "👂", name: "Deaf & Hard of Hearing", desc: "Sign language tour directory, captioning services, visual fire alarm hotels, vibrating pillow alert accommodation." },
              { icon: "🧠", name: "Neurodivergent Traveller", desc: "Sensory-friendly ratings, quiet hour schedules at major attractions, low-stimulation itinerary builder, autism travel cards." },
            ]},
            { title: "Planning Tools", items: [
              { icon: "🏥", name: "Medical Travel Planner", desc: "Hospital proximity maps, oxygen equipment rental worldwide, medication refrigeration, dialysis centre locator." },
              { icon: "✈️", name: "Accessible Air Travel", desc: "Airline wheelchair policies compared, airport assistance pre-booking, airport accessibility maps, priority boarding guide." },
              { icon: "🚂", name: "Accessible Rail & Sea", desc: "Wheelchair train reservations by country, accessible cruise line comparison, adapted ship cabin finder." },
              { icon: "🏨", name: "Verified Accessible Hotels", desc: "Hotels rated by disabled guests — not just compliance ticks. Roll-in showers, bed heights, pool lifts, grab rail photos." },
            ]},
            { title: "Community & Rights", items: [
              { icon: "🤝", name: "Peer Travel Community", desc: "Connect with experienced disabled travellers who've been there. Real insider tips from wheelchair users, blind travellers, Deaf explorers." },
              { icon: "⚖️", name: "Global Disability Rights", desc: "Country-by-country legal rights guide, airport assistance complaints, discrimination reporting, travel insurance for disabled." },
              { icon: "🌿", name: "Eco-Accessible Travel", desc: "Sustainable accessible tourism. Carbon offset programmes, accessible eco-lodges, disabled-led conservation tours." },
              { icon: "🎒", name: "Equipment & Gear Guide", desc: "Best travel wheelchairs reviewed, packing lists by disability, portable ramp reviews, folding cane guides." },
            ]},
          ].map(section => (
            <div key={section.title} style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#334155", fontFamily: "monospace", marginBottom: 16, borderLeft: "2px solid #34d399", paddingLeft: 12 }}>{section.title}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
                {section.items.map(item => (
                  <div key={item.name} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "20px", transition: "all 0.2s", cursor: "pointer" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(52,211,153,0.2)"; e.currentTarget.style.background = "rgba(52,211,153,0.02)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}>
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 8 }}>{item.name}</div>
                    <p style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, margin: 0, fontFamily: "ui-sans-serif, sans-serif" }}>{item.desc}</p>
                    <div style={{ marginTop: 14, fontSize: 11, color: "#34d399", fontFamily: "monospace", cursor: "pointer" }}>Explore →</div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ background: "rgba(52,211,153,0.04)", border: "1px solid rgba(52,211,153,0.15)", borderRadius: 16, padding: "24px 28px", display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
            {[
              { color: "#34d399", title: "🆘 Travelling & Need Help?", text: "Our 24/7 accessible travel assistance line connects you with a specialist who understands disability — not a general call centre. Available in 12 languages." },
              { color: "#60a5fa", title: "📋 Know Your Rights", text: "Airlines, hotels, and attractions must meet accessibility standards. Our rights guide tells you exactly what you can demand — and how to get it." },
              { color: "#fb923c", title: "✈️ Pre-Trip Checklist", text: "Download our disability-specific pre-travel checklist. Covers mobility, visual, hearing, and cognitive needs — customised per destination." },
            ].map(b => (
              <div key={b.title} style={{ flex: 1, minWidth: 220 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: b.color, marginBottom: 6 }}>{b.title}</div>
                <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6, margin: 0, fontFamily: "ui-sans-serif, sans-serif" }}>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedDest && (
        <Modal d={selectedDest} onClose={() => setSelectedDest(null)} onPlanTrip={handlePlanTrip} saved={saved.includes(selectedDest.id)} onSave={toggleSave} />
      )}
    </div>
  );
}
