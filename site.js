// VeloForge site features
// Small JavaScript file for the menu, shop filters, basket and demo form.

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// Example products (the same items shown on the Shop page)
const products = {
  helmet: { name: "Road Cycling Helmet", price: 34.99, photo: "helmet.jpg" },
  pedals: { name: "Flat MTB Pedals", price: 24.99, photo: "pedals.jpg" },
  tyres: { name: "Gravel Tyre", price: 29.99, photo: "tyres.jpg" },
  gloves: { name: "Cycling Gloves", price: 12.99, photo: "gloves.jpg" },
  "bottle-cage": { name: "Bottle Cage", price: 8.99, photo: "bottle-cage.jpg" },
  lights: { name: "Lezyne Mega Drive 2400+ Front Light", price: 99.99, photo: "lights.jpg" },
  "rear-light": { name: "Lezyne Strip Pro Ai Alert 400+ Rear Light", price: 49.99, photo: "rear-light.jpg" },
  "light-set": { name: "Lezyne Hecto Drive / Femto Light Set", price: 39.99, photo: "light-set.jpg" },
  "pocket-pump": { name: "Lezyne Pocket Drive Mini Pump", price: 24.99, photo: "pocket-pump.jpg" },
  "floor-pump": { name: "Lezyne Sport Floor Drive Pump", price: 39.99, photo: "floor-pump.jpg" },
  "mtb-pump": { name: "Lezyne Pocket Drive HV Pump", price: 27.99, photo: "mtb-pump.jpg" },
  "multi-tool": { name: "Lezyne V Pro 17 Multitool", price: 29.99, photo: "multi-tool.jpg" },
  "torque-tool": { name: "Lezyne Pocket Torque Drive", price: 49.99, photo: "torque-tool.jpg" },
  "tyre-levers": { name: "Lezyne Power Tyre Levers", price: 5.99, photo: "tyre-levers.jpg" },
  "tubeless-kit": { name: "Lezyne Pro Tubeless Repair Kit", price: 24.99, photo: "tubeless-kit.jpg" },
  "saddle-bag": { name: "Lezyne Road Caddy Saddle Bag", price: 19.99, photo: "saddle-bag.jpg" },
  "frame-bag": { name: "Lezyne Frame Caddy Bag", price: 39.99, photo: "frame-bag.jpg" },
  "top-tube-bag": { name: "Lezyne Aero Energy Caddy", price: 24.99, photo: "top-tube-bag.jpg" },
  "bottle": { name: "Muc-Off Elite Fly Water Bottle", price: 9.99, photo: "bottle.jpg" },
  "bike-cleaner": { name: "Muc-Off Bike Cleaner", price: 11.99, photo: "bike-cleaner.jpg" },
  "chain-cleaner": { name: "Muc-Off Bio Chain Cleaner 400ml", price: 12.99, photo: "chain-cleaner.jpg" },
  "brush-set": { name: "Muc-Off Premium Brush Set", price: 19.99, photo: "brush-set.jpg" },
  "sealant": { name: "Muc-Off Road and Gravel Tubeless Sealant", price: 14.99, photo: "sealant.jpg" },
  "valves": { name: "Muc-Off V2 Tubeless Valves", price: 24.99, photo: "valves.jpg" },
  "jersey": { name: "Muc-Off Short Sleeve Rider Jersey", price: 39.99, photo: "jersey.jpg" },
  "mtb-shorts": { name: "Muc-Off Mountain Bike Shorts", price: 49.99, photo: "mtb-shorts.jpg" },
  "socks": { name: "Muc-Off Bolt Cycling Socks", price: 12.99, photo: "socks.jpg" },
  "bar-tape": { name: "Wolf Tooth Supple Lite Bar Tape", price: 29.99, photo: "bar-tape.jpg" },
  "grips": { name: "Wolf Tooth Karv Grips V2", price: 24.99, photo: "grips.jpg" },
  "clipless-pedals": { name: "Wolf Tooth DEL Gravel Clipless Pedals", price: 129.99, photo: "clipless-pedals.jpg" },
  "flat-trail-pedals": { name: "Wolf Tooth Waveform Flat Pedals", price: 79.99, photo: "flat-trail-pedals.jpg" },
  "chainring": { name: "Wolf Tooth 104 BCD Chainring", price: 49.99, photo: "chainring.jpg" },
  "seat-clamp": { name: "Wolf Tooth Dual Bolt Seatpost Clamp", price: 24.99, photo: "seat-clamp.jpg" }
};


/* Expanded sample catalogue with matched manufacturer product photographs. See PHOTO-SOURCES.md. */
const extraCatalogue = [{"id":"lights-vf-1","name":"Lezyne Lite Drive 1200+ Front Light","model":"lights","bike":"road gravel mountain","type":"lights","size":"","price":64.99,"fit":"Check handlebar diameter and mount fit.","variant":0,"brand":"lezyne","photo":"real-lights-vf-1.jpg","desc":"Front lighting for cycling."},{"id":"lights-vf-2","name":"Lezyne Macro Drive 1400+ Front Light","model":"lights","bike":"road gravel mountain","type":"lights","size":"","price":79.99,"fit":"Check handlebar diameter and mount fit.","variant":1,"brand":"lezyne","photo":"real-lights-vf-2.jpg","desc":"Front lighting for cycling."},{"id":"rear-light-vf-1","name":"Lezyne KTV Drive+ Rear Light","model":"rear-light","bike":"road gravel mountain","type":"lights","size":"","price":19.99,"fit":"Check seatpost shape and strap fit.","variant":0,"brand":"lezyne","photo":"real-rear-light-vf-1.jpg","desc":"Rear visibility light for cycling."},{"id":"rear-light-vf-2","name":"Lezyne Zecto Drive 200+ Rear Light","model":"rear-light","bike":"road gravel mountain","type":"lights","size":"","price":34.99,"fit":"Check seatpost shape and strap fit.","variant":1,"brand":"lezyne","photo":"real-rear-light-vf-2.jpg","desc":"Rear visibility light for cycling."},{"id":"light-set-vf-1","name":"Lezyne Hecto Drive 500XL / KTV Drive+ Pair","model":"light-set","bike":"road gravel mountain","type":"lights","size":"","price":39.99,"fit":"Check handlebar and seatpost fit.","variant":0,"brand":"lezyne","photo":"real-light-set-vf-1.jpg","desc":"Front and rear bicycle light set."},{"id":"light-set-vf-2","name":"Lezyne Macro Drive 1400+ / Strip Drive Pro 400+ Pair","model":"light-set","bike":"road gravel mountain","type":"lights","size":"","price":119.99,"fit":"Check handlebar and seatpost fit.","variant":1,"brand":"lezyne","photo":"real-light-set-vf-2.jpg","desc":"Front and rear bicycle light set."},{"id":"saddle-bag-vf-1","name":"Lezyne Micro Caddy Saddle Bag","model":"saddle-bag","bike":"road gravel","type":"bags","size":"","price":13.99,"fit":"Attaches under compatible saddle rails.","variant":0,"brand":"lezyne","photo":"real-saddle-bag-vf-1.jpg","desc":"Under-saddle storage for ride essentials."},{"id":"saddle-bag-vf-2","name":"Lezyne Road Caddy XL Saddle Bag","model":"saddle-bag","bike":"road gravel","type":"bags","size":"","price":25.99,"fit":"Attaches under compatible saddle rails.","variant":1,"brand":"lezyne","photo":"real-saddle-bag-vf-2.jpg","desc":"Under-saddle storage for ride essentials."},{"id":"frame-bag-vf-1","name":"Lezyne Bar Caddy Handlebar Bag","model":"frame-bag","bike":"gravel road mountain","type":"bags","size":"","price":28.99,"fit":"Check handlebar width and mounting clearance.","variant":0,"brand":"lezyne","photo":"real-frame-bag-vf-1.jpg","desc":"Handlebar storage bag for cycling."},{"id":"frame-bag-vf-2","name":"Lezyne Hard Bar Caddy Handlebar Bag","model":"frame-bag","bike":"gravel road mountain","type":"bags","size":"","price":51.99,"fit":"Check handlebar width and clearance for brake cables.","variant":1,"brand":"lezyne","photo":"real-frame-bag-vf-2.jpg","desc":"Handlebar storage bag for cycling."},{"id":"top-tube-bag-vf-1","name":"Lezyne Energy Caddy XL","model":"top-tube-bag","bike":"road gravel","type":"bags","size":"","price":17.99,"fit":"Check top tube shape and mounting space.","variant":0,"brand":"lezyne","photo":"real-top-tube-bag-vf-1.jpg","desc":"Top tube storage for quick access during rides."},{"id":"top-tube-bag-vf-2","name":"Lezyne Smart Energy Caddy XL","model":"top-tube-bag","bike":"road gravel","type":"bags","size":"","price":31.99,"fit":"Check top tube shape and mounting space.","variant":1,"brand":"lezyne","photo":"real-top-tube-bag-vf-2.jpg","desc":"Top tube storage for quick access during rides."},{"id":"bottle-cage-vf-1","name":"Lezyne Flow Cage","model":"bottle-cage","bike":"road gravel mountain","type":"accessories","size":"","price":9.99,"fit":"Fits frames with standard two-bolt bottle-cage mounts.","variant":0,"brand":"lezyne","photo":"real-bottle-cage-vf-1.jpg","desc":"Mounts a compatible bottle to your bike."},{"id":"bottle-cage-vf-2","name":"Lezyne CNC Cage AL","model":"bottle-cage","bike":"road gravel mountain","type":"accessories","size":"","price":19.99,"fit":"Fits frames with standard two-bolt bottle-cage mounts.","variant":1,"brand":"lezyne","photo":"real-bottle-cage-vf-2.jpg","desc":"Mounts a compatible bottle to your bike."},{"id":"bottle-vf-1","name":"Lezyne Flow Bottle 600","model":"bottle","bike":"road gravel mountain","type":"accessories","size":"","price":6.99,"fit":"Check bottle cage fit.","variant":0,"brand":"lezyne","photo":"real-bottle-vf-1.jpg","desc":"Water bottle for hydration on the move."},{"id":"bottle-vf-2","name":"Lezyne Flow Bottle 750","model":"bottle","bike":"road gravel mountain","type":"accessories","size":"","price":12.99,"fit":"Check bottle cage fit.","variant":1,"brand":"lezyne","photo":"real-bottle-vf-2.jpg","desc":"Water bottle for hydration on the move."},{"id":"pocket-pump-vf-1","name":"Lezyne Road Drive Hand Pump","model":"pocket-pump","bike":"road gravel","type":"pumps","size":"","price":39.99,"fit":"Presta valve only; check your valve before choosing.","variant":0,"brand":"lezyne","photo":"real-pocket-pump-vf-1.jpg","desc":"Compact hand pump for rides."},{"id":"pocket-pump-vf-2","name":"Lezyne Grip Drive HP Hand Pump","model":"pocket-pump","bike":"road gravel","type":"pumps","size":"","price":31.99,"fit":"Check valve compatibility.","variant":1,"brand":"lezyne","photo":"real-pocket-pump-vf-2.png","desc":"Compact hand pump for rides."},{"id":"floor-pump-vf-1","name":"Lezyne Macro Floor Drive ABS","model":"floor-pump","bike":"road gravel mountain","type":"pumps","size":"","price":28.99,"fit":"Check the valve head and pressure range.","variant":0,"brand":"lezyne","photo":"real-floor-pump-vf-1.jpg","desc":"Workshop floor pump for tyre inflation."},{"id":"floor-pump-vf-2","name":"Lezyne CNC Digital Drive 3.5","model":"floor-pump","bike":"road gravel mountain","type":"pumps","size":"","price":119.99,"fit":"Check the valve head and pressure range.","variant":1,"brand":"lezyne","photo":"real-floor-pump-vf-2.jpg","desc":"Workshop floor pump for tyre inflation."},{"id":"mtb-pump-vf-1","name":"Lezyne Grip Drive HV Hand Pump","model":"mtb-pump","bike":"gravel mountain","type":"pumps","size":"","price":19.99,"fit":"Check valve compatibility.","variant":0,"brand":"lezyne","photo":"real-mtb-pump-vf-1.png","desc":"High-volume hand pump for wider tyres."},{"id":"mtb-pump-vf-2","name":"Lezyne Pocket Drive Pro HV Hand Pump","model":"mtb-pump","bike":"gravel mountain","type":"pumps","size":"","price":35.99,"fit":"Check valve compatibility.","variant":1,"brand":"lezyne","photo":"real-mtb-pump-vf-2.jpg","desc":"High-volume hand pump for wider tyres."},{"id":"gloves-vf-1","name":"Muc-Off MTB Gloves - Black","model":"gloves","bike":"mountain gravel","type":"clothing","size":"clothing-s clothing-m clothing-l","price":8.99,"fit":"Sizes S, M and L. Check your palm measurement.","variant":0,"brand":"mucoff","photo":"real-gloves-vf-1.jpg","desc":"Cycling gloves for grip and comfort."},{"id":"gloves-vf-2","name":"Muc-Off MTB Gloves - Bolt","model":"gloves","bike":"mountain gravel","type":"clothing","size":"clothing-s clothing-m clothing-l","price":16.99,"fit":"Sizes S, M and L. Check your palm measurement.","variant":1,"brand":"mucoff","photo":"real-gloves-vf-2.jpg","desc":"Cycling gloves for grip and comfort."},{"id":"jersey-vf-1","name":"Muc-Off Short Sleeve Rider Jersey Racing - Grey","model":"jersey","bike":"road gravel mountain","type":"clothing","size":"clothing-s clothing-m clothing-l","price":28.99,"fit":"Check the manufacturer size guide.","variant":0,"brand":"mucoff","photo":"real-jersey-vf-1.jpg","desc":"Cycling jersey for riding."},{"id":"jersey-vf-2","name":"Muc-Off Long Sleeve Rider Jersey Factory - Black","model":"jersey","bike":"road gravel mountain","type":"clothing","size":"clothing-s clothing-m clothing-l","price":51.99,"fit":"Check the manufacturer size guide.","variant":1,"brand":"mucoff","photo":"real-jersey-vf-2.jpg","desc":"Cycling jersey for riding."},{"id":"mtb-shorts-vf-1","name":"Muc-Off Mountain Bike Shorts - Blue","model":"mtb-shorts","bike":"mountain","type":"clothing","size":"clothing-s","price":35.99,"fit":"Check waist measurement and available sizes.","variant":0,"stock":false,"brand":"mucoff","photo":"real-mtb-shorts-vf-1.jpg","desc":"Mountain bike riding shorts."},{"id":"mtb-shorts-vf-2","name":"Race Face Ruxton Shorts","model":"mtb-shorts","bike":"mountain","type":"clothing","size":"clothing-s","price":64.99,"fit":"Check waist measurement and available sizes.","variant":1,"brand":"raceface","photo":"real-mtb-shorts-vf-2.jpg","desc":"Mountain bike riding shorts."},{"id":"socks-vf-1","name":"Muc-Off Technical Riders Socks - Green","model":"socks","bike":"road gravel mountain","type":"clothing","size":"","price":8.99,"fit":"Check the manufacturer size guide.","variant":0,"brand":"mucoff","photo":"real-socks-vf-1.jpg","desc":"Cycling socks for ride comfort."},{"id":"socks-vf-2","name":"Muc-Off Waterproof Socks","model":"socks","bike":"road gravel mountain","type":"clothing","size":"","price":16.99,"fit":"Check the manufacturer size guide.","variant":1,"brand":"mucoff","photo":"real-socks-vf-2.jpg","desc":"Cycling socks for ride comfort."},{"id":"helmet-vf-1","name":"Bell XR Mips Solid Helmet","model":"helmet","bike":"road gravel","type":"helmets","size":"helmet-bell-m","price":129.99,"fit":"Size M: 55–59 cm. Measure your head before choosing.","variant":0,"brand":"bell","photo":"real-helmet-vf-1.jpg","desc":"Road and gravel cycling helmet."},{"id":"helmet-vf-2","name":"Bell XR Spherical Solid Helmet","model":"helmet","bike":"road gravel","type":"helmets","size":"","price":199.99,"fit":"Check Bell’s model-specific size chart and measure your head.","variant":1,"brand":"bell","photo":"real-helmet-vf-2.jpg","desc":"Road and gravel cycling helmet."},{"id":"bar-tape-vf-1","name":"Wolf Tooth Supple Bar Tape - Black","model":"bar-tape","bike":"road gravel","type":"components","size":"","price":39.99,"fit":"Check handlebar length and wrap thickness.","variant":0,"brand":"wolf","photo":"real-bar-tape-vf-1.jpg","desc":"Drop-bar tape for handlebar grip and comfort."},{"id":"bar-tape-vf-2","name":"Wolf Tooth Supple Bar Tape - Brown","model":"bar-tape","bike":"road gravel","type":"components","size":"","price":39.99,"fit":"Check handlebar length and wrap thickness.","variant":1,"brand":"wolf","photo":"real-bar-tape-vf-2.jpg","desc":"Drop-bar tape for handlebar grip and comfort."},{"id":"grips-vf-1","name":"Wolf Tooth Fat Paw Grips V2","model":"grips","bike":"mountain","type":"components","size":"","price":17.99,"fit":"Check the grip diameter and handlebar space.","variant":0,"brand":"wolf","photo":"real-grips-vf-1.jpg","desc":"Mountain-bike handlebar grips."},{"id":"grips-vf-2","name":"Wolf Tooth Echo Lock-On Grips","model":"grips","bike":"mountain","type":"components","size":"","price":31.99,"fit":"Check the grip diameter and handlebar space.","variant":1,"brand":"wolf","photo":"real-grips-vf-2.jpg","desc":"Mountain-bike handlebar grips."},{"id":"chainring-vf-1","name":"Wolf Tooth Oval 104 BCD Chainring 32T","model":"chainring","bike":"mountain","type":"components","size":"104-bcd","price":35.99,"fit":"104 mm BCD, 32T. Confirm chain compatibility.","variant":0,"brand":"wolf","photo":"real-chainring-vf-1.jpg","desc":"Replacement chainring for compatible cranks."},{"id":"chainring-vf-2","name":"Wolf Tooth 96 mm BCD Chainring for Shimano XT M8000","model":"chainring","bike":"mountain","type":"components","size":"96-bcd","price":69.99,"fit":"96 mm BCD. Check Shimano XT M8000 or SLX M7000 crank compatibility and chain type.","variant":1,"brand":"wolf","photo":"real-chainring-vf-2.jpg","desc":"Replacement chainring for compatible cranks."},{"id":"seat-clamp-vf-1","name":"Wolf Tooth Quick Release Seatpost Clamp - Black","model":"seat-clamp","bike":"road gravel mountain","type":"components","size":"","price":17.99,"fit":"Measure the frame seat tube outside diameter.","variant":0,"brand":"wolf","photo":"real-seat-clamp-vf-1.jpg","desc":"Fits compatible bicycle frame seat tube."},{"id":"seat-clamp-vf-2","name":"Wolf Tooth Seatpost Clamp - Black","model":"seat-clamp","bike":"road gravel mountain","type":"components","size":"","price":31.99,"fit":"Measure the frame seat tube outside diameter.","variant":1,"brand":"wolf","photo":"real-seat-clamp-vf-2.jpg","desc":"Fits compatible bicycle frame seat tube."},{"id":"pedals-vf-1","name":"Race Face Ride Pedals","model":"pedals","bike":"mountain gravel","type":"pedals","size":"9/16","price":39.99,"fit":"9/16-inch axle. Check your crank threads first.","variant":0,"brand":"raceface","photo":"real-pedals-vf-1.png","desc":"Flat-platform cycling pedals."},{"id":"pedals-vf-2","name":"Race Face Chester Pedals","model":"pedals","bike":"mountain gravel","type":"pedals","size":"9/16","price":54.99,"fit":"9/16-inch axle. Check your crank threads first.","variant":1,"brand":"raceface","photo":"real-pedals-vf-2.png","desc":"Flat-platform cycling pedals."},{"id":"clipless-pedals-vf-1","name":"Wolf Tooth ALT Performance XC Clipless Pedal","model":"clipless-pedals","bike":"mountain gravel","type":"pedals","size":"9/16","price":149.99,"fit":"Use compatible cleats and crank threads.","variant":0,"brand":"wolf","photo":"real-clipless-pedals-vf-1.jpg","desc":"Clipless pedals for compatible cycling cleats."},{"id":"clipless-pedals-vf-2","name":"Wolf Tooth MK0 DEL Gravel Race Clipless Pedal","model":"clipless-pedals","bike":"gravel road","type":"pedals","size":"9/16","price":299.99,"fit":"Use compatible cleats and crank threads.","variant":1,"brand":"wolf","photo":"real-clipless-pedals-vf-2.webp","desc":"Clipless pedals for compatible cycling cleats."},{"id":"flat-trail-pedals-vf-1","name":"Race Face Atlas Pedals","model":"flat-trail-pedals","bike":"mountain gravel","type":"pedals","size":"9/16","price":169.99,"fit":"Check crank thread size.","variant":0,"brand":"raceface","photo":"real-flat-trail-pedals-vf-1.png","desc":"Flat pedals designed for trail riding."},{"id":"flat-trail-pedals-vf-2","name":"Wolf Tooth Ripsaw Aluminum Pedals - Raw Silver","model":"flat-trail-pedals","bike":"mountain gravel","type":"pedals","size":"9/16","price":179.99,"fit":"Check crank thread size.","variant":1,"brand":"wolf","photo":"real-flat-trail-pedals-vf-2.jpg","desc":"Flat pedals designed for trail riding."},{"id":"tyres-vf-1","name":"Panaracer GravelKing X1 TLR Gravel Tyre","model":"tyres","bike":"gravel","type":"tyres","size":"700x40","price":54.99,"fit":"700 × 40c (40-622) option; check tyre and rim clearance.","variant":0,"brand":"panaracer","photo":"real-tyres-vf-1.jpg","desc":"Gravel cycling tyre."},{"id":"tyres-vf-2","name":"Panaracer GravelKing SK R-Line TLR Gravel Tyre","model":"tyres","bike":"gravel","type":"tyres","size":"700x40","price":64.99,"fit":"700 × 40c (40-622) option; check tyre and rim clearance.","variant":1,"brand":"panaracer","photo":"real-tyres-vf-2.webp","desc":"Gravel cycling tyre."},{"id":"tubeless-kit-vf-1","name":"Muc-Off Puncture Plug Repair Kit","model":"tubeless-kit","bike":"gravel mountain","type":"tyres","size":"","price":17.99,"fit":"For compatible tubeless tyres only.","variant":0,"brand":"mucoff","photo":"real-tubeless-kit-vf-1.jpg","desc":"On-the-go tubeless puncture repair tool."},{"id":"tubeless-kit-vf-2","name":"Muc-Off Precision Tubeless Repair Capsule - Black","model":"tubeless-kit","bike":"gravel mountain","type":"tyres","size":"","price":31.99,"fit":"For compatible tubeless tyres only.","variant":1,"brand":"mucoff","photo":"real-tubeless-kit-vf-2.jpg","desc":"On-the-go tubeless puncture repair tool."},{"id":"sealant-vf-1","name":"Muc-Off MTB Tubeless Sealant","model":"sealant","bike":"mountain","type":"tyres","size":"","price":5.99,"fit":"For compatible tubeless-ready MTB tyres and rims. Check sealant requirements.","variant":0,"brand":"mucoff","photo":"real-sealant-vf-1.jpg","desc":"Tyre puncture-protection sealant."},{"id":"sealant-vf-2","name":"Muc-Off Inner Tube Sealant","model":"sealant","bike":"road gravel mountain","type":"tyres","size":"","price":11.99,"fit":"For inner tubes; not intended as tubeless tyre sealant.","variant":1,"brand":"mucoff","photo":"real-sealant-vf-2.png","desc":"Tyre puncture-protection sealant."},{"id":"valves-vf-1","name":"Muc-Off Big Bore Lite Tubeless Valves","model":"valves","bike":"road gravel mountain","type":"tyres","size":"","price":39.99,"fit":"Match the valve length to rim depth.","variant":0,"brand":"mucoff","photo":"real-valves-vf-1.png","desc":"Replacement tubeless valve set."},{"id":"valves-vf-2","name":"Muc-Off Big Bore Hybrid Tubeless Valves","model":"valves","bike":"road gravel mountain","type":"tyres","size":"","price":39.99,"fit":"Match the valve length to rim depth.","variant":1,"brand":"mucoff","photo":"real-valves-vf-2.png","desc":"Replacement tubeless valve set."},{"id":"multi-tool-vf-1","name":"Lezyne RAP II 8 Multitool","model":"multi-tool","bike":"road gravel mountain","type":"tools","size":"","price":21.99,"fit":"Check the bolt sizes on your bike.","variant":0,"brand":"lezyne","photo":"real-multi-tool-vf-1.jpg","desc":"Compact cycling repair multitool."},{"id":"multi-tool-vf-2","name":"Lezyne Super SV 23 Multitool","model":"multi-tool","bike":"road gravel mountain","type":"tools","size":"","price":38.99,"fit":"Check the bolt sizes on your bike.","variant":1,"brand":"lezyne","photo":"real-multi-tool-vf-2.jpg","desc":"Compact cycling repair multitool."},{"id":"torque-tool-vf-1","name":"Lezyne Torque Drive","model":"torque-tool","bike":"road gravel mountain","type":"tools","size":"","price":35.99,"fit":"Follow the torque values printed on your components.","variant":0,"brand":"lezyne","photo":"real-torque-tool-vf-1.jpg","desc":"Torque tool for bicycle maintenance."},{"id":"torque-tool-vf-2","name":"Park Tool ATD-1.2 Adjustable Torque Driver","model":"torque-tool","bike":"road gravel mountain","type":"tools","size":"","price":65.99,"fit":"Follow the torque values printed on your components.","variant":1,"brand":"park","photo":"real-torque-tool-vf-2.jpg","desc":"Torque tool for bicycle maintenance."},{"id":"tyre-levers-vf-1","name":"Lezyne Matrix Lever","model":"tyre-levers","bike":"road gravel mountain","type":"tools","size":"","price":4.99,"fit":"Check rim manufacturer guidance before use.","variant":0,"brand":"lezyne","photo":"real-tyre-levers-vf-1.jpg","desc":"Tools for removing and fitting bicycle tyres."},{"id":"tyre-levers-vf-2","name":"Lezyne Power Lever XL","model":"tyre-levers","bike":"road gravel mountain","type":"tools","size":"","price":7.99,"fit":"Check rim manufacturer guidance before use.","variant":1,"brand":"lezyne","photo":"real-tyre-levers-vf-2.jpg","desc":"Tools for removing and fitting bicycle tyres."},{"id":"bike-cleaner-vf-1","name":"Muc-Off Bike Cleaner Concentrate 500ml","model":"bike-cleaner","bike":"road gravel mountain","type":"maintenance","size":"","price":19.99,"fit":"Follow the instructions on the bottle.","variant":0,"brand":"mucoff","photo":"real-bike-cleaner-vf-1.jpg","desc":"Concentrated bicycle cleaning product."},{"id":"bike-cleaner-vf-2","name":"Muc-Off Bike Cleaner Concentrate 1L","model":"bike-cleaner","bike":"road gravel mountain","type":"maintenance","size":"","price":31.99,"fit":"Follow the instructions on the bottle.","variant":1,"brand":"mucoff","photo":"real-bike-cleaner-vf-2.jpg","desc":"Concentrated bicycle cleaning product."},{"id":"chain-cleaner-vf-1","name":"Muc-Off Bio Drivetrain Cleaner","model":"chain-cleaner","bike":"road gravel mountain","type":"maintenance","size":"","price":21.99,"fit":"Keep cleaning fluids away from braking surfaces.","variant":0,"brand":"mucoff","photo":"real-chain-cleaner-vf-1.png","desc":"Cleaner for bicycle drivetrain components."},{"id":"chain-cleaner-vf-2","name":"Muc-Off Water-Soluble Bike Bio Degreaser 500ml","model":"chain-cleaner","bike":"road gravel mountain","type":"maintenance","size":"","price":13.99,"fit":"Keep cleaning fluids away from braking surfaces.","variant":1,"brand":"mucoff","photo":"real-chain-cleaner-vf-2.jpg","desc":"Cleaner for bicycle drivetrain components."},{"id":"brush-set-vf-1","name":"Muc-Off Drivetrain Detailing Brush","model":"brush-set","bike":"road gravel mountain","type":"maintenance","size":"","price":9.99,"fit":"Use a suitable brush for each surface.","variant":0,"brand":"mucoff","photo":"real-brush-set-vf-1.png","desc":"Brushes for bicycle cleaning."},{"id":"brush-set-vf-2","name":"Muc-Off 5x Premium Brush Kit","model":"brush-set","bike":"road gravel mountain","type":"maintenance","size":"","price":39.99,"fit":"Use a suitable brush for each surface.","variant":1,"brand":"mucoff","photo":"real-brush-set-vf-2.jpg","desc":"Brushes for bicycle cleaning."}];

const catalogueBrands = { veloforge:"VeloForge", lezyne:"Lezyne", mucoff:"Muc-Off", wolf:"Wolf Tooth", raceface:"Race Face", bell:"Bell", panaracer:"Panaracer", park:"Park Tool" };
const brandPicker = document.querySelector("#brand");
if (brandPicker) Object.entries(catalogueBrands).forEach(([id,label]) => {
  if (!Array.from(brandPicker.options).some(option=>option.value===id)) brandPicker.add(new Option(label,id));
});
function escapeHTML(value) {
  return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
extraCatalogue.forEach(item => {
  products[item.id]={name:item.name,price:item.price,photo:item.photo};
  const grid=document.querySelector('[data-group="'+item.type+'"] .product-grid');
  if(!grid)return;
  const article=document.createElement("article");
  article.className="product-card real-product";article.id=item.id;
  Object.assign(article.dataset,{name:item.name.toLowerCase(),bike:item.bike,type:item.type,size:item.size,brand:item.brand,price:item.price.toFixed(2),stock:String(item.stock!==false)});
  const stock=item.stock!==false, name=escapeHTML(item.name);
  article.innerHTML='<button class="product-image product-preview" type="button" aria-label="View photo of '+name+'"><img loading="lazy" src="images/products/'+item.photo+'" alt="'+name+'"><span class="product-label">'+(stock?'Manufacturer photo':'Out of stock')+'</span></button><div class="product-info"><p class="product-type">'+escapeHTML(catalogueBrands[item.brand])+'</p><h3>'+name+'</h3><p class="product-description">'+escapeHTML(item.desc)+'</p><p class="product-fit">'+escapeHTML(item.fit)+'</p><div class="product-bottom"><strong>£'+item.price.toFixed(2)+'</strong><button class="product-action add-to-cart" type="button" data-add="'+item.id+'" '+(stock?'':'disabled')+'>'+(stock?'Add to basket ＋':'Unavailable')+'</button></div></div>';
  grid.append(article);
});

function pounds(number) {
  return "£" + number.toFixed(2);
}

let basket = {};
try {
  basket = JSON.parse(localStorage.getItem("veloforgeBasket") || "{}");
  if (!basket || typeof basket !== "object" || Array.isArray(basket)) basket = {};
} catch (error) {
  basket = {};
}

function saveBasket() {
  try {
    localStorage.setItem("veloforgeBasket", JSON.stringify(basket));
  } catch (error) {
    // The basket can still work for this visit if storage is blocked.
  }
  updateBasket();
}

function updateBasket() {
  let count = 0;
  let total = 0;
  const cartItems = document.querySelector("#cart-items");

  Object.keys(basket).forEach(function (id) {
    if (!products[id]) return;
    const quantity = Math.min(99, Math.max(0, Number(basket[id]) || 0));
    if (quantity === 0) {
      delete basket[id];
    } else {
      basket[id] = quantity;
      count += quantity;
      total += products[id].price * quantity;
    }
  });

  document.querySelectorAll(".cart-count").forEach(function (badge) {
    badge.textContent = count;
  });
  document.querySelectorAll("[data-open-cart]").forEach(function (button) {
    button.setAttribute("aria-label", "Open basket, " + count + " items");
  });

  if (!cartItems) return;
  const totalElement = document.querySelector("#cart-total");
  totalElement.textContent = pounds(total);

  if (count === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your basket is empty. Have a look at the shop to find some gear.</p>';
    return;
  }

  cartItems.innerHTML = Object.keys(basket).filter(function (id) {
    return products[id] && basket[id] > 0;
  }).map(function (id) {
    const item = products[id];
    return '<div class="cart-item">' +
      '<img src="' + (item.photo.startsWith("data:") ? item.photo : "images/products/" + item.photo) + '" alt="">' +
      '<div><strong>' + item.name + '</strong>' +
      '<p>' + pounds(item.price) + ' each</p>' +
      '<div class="cart-item-controls">' +
      '<button type="button" data-quantity="-1" data-id="' + id + '" aria-label="Remove one ' + item.name + '">−</button>' +
      '<span>' + basket[id] + '</span>' +
      '<button type="button" data-quantity="1" data-id="' + id + '" aria-label="Add one ' + item.name + '">+</button>' +
      '<button type="button" class="remove-item" data-remove="' + id + '">Remove</button>' +
      '</div></div></div>';
  }).join("");
}

const cartDialog = document.querySelector("#cart-dialog");
document.querySelectorAll("[data-open-cart]").forEach(function (button) {
  button.addEventListener("click", function () {
    updateBasket();
    if (cartDialog && !cartDialog.open) cartDialog.showModal();
  });
});

document.querySelectorAll("[data-close-cart]").forEach(function (button) {
  button.addEventListener("click", function () {
    if (cartDialog) cartDialog.close();
  });
});

if (cartDialog) {
  cartDialog.addEventListener("click", function (event) {
    if (event.target === cartDialog) cartDialog.close();
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove]");

    if (quantityButton) {
      const id = quantityButton.dataset.id;
      basket[id] = (Number(basket[id]) || 0) + Number(quantityButton.dataset.quantity);
      if (basket[id] <= 0) delete basket[id];
      saveBasket();
    }
    if (removeButton) {
      delete basket[removeButton.dataset.remove];
      saveBasket();
    }
  });
}

// Add to basket buttons
document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const id = button.dataset.add;
    if (!products[id]) return;
    basket[id] = (Number(basket[id]) || 0) + 1;
    saveBasket();
    button.textContent = "Added ✓";
    window.setTimeout(function () {
      button.textContent = "Add to basket ＋";
    }, 1200);
  });
});

updateBasket();

// Filter and sort products on the shop page
const filterForm = document.querySelector("#filter-form");
const productGrid = document.querySelector("#product-grid");

if (filterForm && productGrid) {
  const cards = Array.from(productGrid.querySelectorAll(".product-card"));
  const departments = Array.from(productGrid.querySelectorAll(".catalogue-department"));
  const groups = Array.from(productGrid.querySelectorAll(".catalogue-group"));
  const search = document.querySelector("#search");
  const bikeType = document.querySelector("#bike-type");
  const department = document.querySelector("#department");
  const productType = document.querySelector("#product-type");
  const productSize = document.querySelector("#product-size");
  const sizeHelp = document.querySelector("#size-help");
  const clearSize = document.querySelector("#clear-size");
  const priceRange = document.querySelector("#price-range");
  const brand = document.querySelector("#brand");
  const inStock = document.querySelector("#in-stock");
  const sort = document.querySelector("#sort");

  const sizeNames = {
    "helmet-m": "Helmet M (54–58 cm)",
    "helmet-bell-m": "Bell helmet M (55–59 cm)",
    "96-bcd": "96 mm chainring BCD",
    "clothing-s": "Clothing S – Small",
    "clothing-m": "Clothing M – Medium",
    "clothing-l": "Clothing L – Large",
    "700x40": "700 × 40c tyre (40-622)",
    "9/16": "9/16-inch pedal thread",
    "104-bcd": "104 mm chainring BCD"
  };

  const categoryDepartments = {};
  groups.forEach(group => {
    categoryDepartments[group.dataset.group] = group.closest(".catalogue-department").dataset.dept;
  });

  function updateTypes() {
    for (const option of productType.options) {
      const allowed = !option.value || !department.value || categoryDepartments[option.value] === department.value;
      option.hidden = !allowed;
      option.disabled = !allowed;
    }
    for (const group of productType.querySelectorAll("optgroup")) {
      group.hidden = Array.from(group.children).every(option => option.disabled);
    }
    if (productType.selectedOptions[0]?.disabled) productType.value = "";
  }

  function inCategory(card) {
    return (!department.value || categoryDepartments[card.dataset.type] === department.value) &&
      (!productType.value || card.dataset.type === productType.value);
  }

  function updateSizes() {
    const previous = productSize.value;
    const available = cards.filter(inCategory);
    const sizes = Object.keys(sizeNames).filter(size => available.some(card => card.dataset.size.split(" ").includes(size)));
    productSize.replaceChildren(new Option("Any size", ""));
    sizes.forEach(size => {
      const count = available.filter(card => card.dataset.size.split(" ").includes(size)).length;
      productSize.add(new Option(sizeNames[size] + " (" + count + ")", size));
    });
    productSize.value = sizes.includes(previous) ? previous : "";
    productSize.disabled = sizes.length === 0;
    clearSize.hidden = !productSize.value;
    sizeHelp.textContent = sizes.length === 0
      ? "No specific sizes listed in this group. Check each product’s fit notes."
      : "Only listed sizes are shown. Check the product’s fit notes before choosing.";
  }

  const params = new URLSearchParams(window.location.search);
  search.value = params.get("q") || "";
  if (Array.from(department.options).some(o => o.value === params.get("department"))) department.value = params.get("department");
  if (Array.from(productType.options).some(o => o.value === params.get("category"))) {
    productType.value = params.get("category");
    if (productType.value) department.value = categoryDepartments[productType.value];
  }
  if (["road", "gravel", "mountain"].includes(params.get("bike"))) bikeType.value = params.get("bike");
  updateTypes();
  updateSizes();

  function filterProducts() {
    document.querySelectorAll(".department-menu a").forEach(link => {
      const active = link.hasAttribute("data-category")
        ? link.dataset.category === productType.value && link.dataset.department === department.value
        : !productType.value && link.dataset.department === department.value;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    const query = search.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      const price = Number(card.dataset.price);
      const matchesSearch = (card.dataset.name + " " + card.textContent).toLowerCase().includes(query);
      const matchesBike = !bikeType.value || card.dataset.bike.split(" ").includes(bikeType.value);
      const matchesSize = !productSize.value || card.dataset.size.split(" ").includes(productSize.value);
      const matchesBrand = !brand.value || card.dataset.brand === brand.value;
      const matchesStock = !inStock.checked || card.dataset.stock === "true";
      const matchesPrice = !priceRange.value ||
        (priceRange.value === "under20" && price < 20) ||
        (priceRange.value === "20-50" && price >= 20 && price <= 50) ||
        (priceRange.value === "over50" && price > 50);
      const show = matchesSearch && matchesBike && inCategory(card) && matchesSize && matchesBrand && matchesStock && matchesPrice;
      card.hidden = !show;
      if (show) count++;
    });

    groups.forEach(group => {
      const grid = group.querySelector(".product-grid");
      const groupCards = Array.from(grid.querySelectorAll(".product-card"));
      groupCards.sort((a,b) => {
        if (sort.value === "price-up") return Number(a.dataset.price) - Number(b.dataset.price);
        if (sort.value === "price-down") return Number(b.dataset.price) - Number(a.dataset.price);
        return a.dataset.name.localeCompare(b.dataset.name);
      }).forEach(card => grid.appendChild(card));
      const number = groupCards.filter(card => !card.hidden).length;
      group.hidden = number === 0;
      group.querySelector(".group-count").textContent = number + (number === 1 ? " item" : " items");
    });
    departments.forEach(section => {
      const number = section.querySelectorAll(".product-card:not([hidden])").length;
      section.hidden = number === 0;
      section.querySelector(".department-count").textContent = number + (number === 1 ? " item" : " items");
    });
    document.querySelector("#catalogue-title").textContent = productType.value ? productType.selectedOptions[0].textContent : department.value ? department.selectedOptions[0].textContent : "All products";
    document.querySelector("#product-count").textContent = count + (count === 1 ? " item" : " items");
    document.querySelector("#filter-feedback").textContent = count === cards.length ? "Showing all example products." : "Showing " + count + " matching products.";
    document.querySelector("#empty-results").hidden = count !== 0;
    clearSize.hidden = !productSize.value;
  }

  function clearFilters() {
    filterForm.reset();
    search.value = "";
    sort.value = "name";
    updateTypes();
    updateSizes();
    history.replaceState(null, "", window.location.pathname + window.location.hash);
    filterProducts();
  }
  department.addEventListener("change", () => {
    productType.value = "";
    productSize.value = "";
    updateTypes();
    updateSizes();
  });
  productType.addEventListener("change", () => {
    if (productType.value) department.value = categoryDepartments[productType.value];
    productSize.value = "";
    updateTypes();
    updateSizes();
  });
  filterForm.addEventListener("change", filterProducts);
  search.addEventListener("input", filterProducts);
  sort.addEventListener("change", filterProducts);
  clearSize.addEventListener("click", () => { productSize.value = ""; filterProducts(); });
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);
  document.querySelector("#empty-clear").addEventListener("click", clearFilters);

  document.querySelectorAll(".department-menu a").forEach(link => link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    clearFilters();
    department.value = link.dataset.department;
    productType.value = link.dataset.category || "";
    updateTypes();
    updateSizes();
    filterProducts();
    history.replaceState(null, "", link.href);
    document.querySelector("#products").scrollIntoView({block:"start"});
  }));

  const filterToggle = document.querySelector("#filter-toggle");
  const filterPanel = document.querySelector("#filters");
  filterToggle.addEventListener("click", function () {
    const open = filterPanel.classList.toggle("is-open");
    filterToggle.setAttribute("aria-expanded", String(open));
  });
  const directory = document.querySelector(".shop-directory");
  if (window.matchMedia("(max-width: 600px)").matches && directory) directory.open = false;
  filterProducts();
  if (window.location.hash === "#basket") cartDialog.showModal();
}

// The contact form is a demonstration, so no data is sent or saved.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    document.querySelector("#form-status").textContent =
      "Your example message is ready. Nothing was sent because this is a coursework prototype.";
    contactForm.reset();
  });
}

/* Extra interface interactions - written for VeloForge */
(function () {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".site-header");
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
  const topButton = document.createElement("button");
  topButton.type = "button";
  topButton.className = "back-top";
  topButton.textContent = "↑";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.hidden = true;
  document.body.append(topButton);
  topButton.addEventListener("click", () => window.scrollTo({top: 0, behavior: reducedMotion.matches ? "instant" : "smooth"}));
  function scrollUpdate() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (distance > 0 ? scrollY / distance : 0) + ")";
    topButton.hidden = scrollY < 450;
    if (header) header.classList.toggle("scrolled", scrollY > 30);
  }
  window.addEventListener("scroll", scrollUpdate, {passive: true});
  window.addEventListener("resize", scrollUpdate);
  scrollUpdate();

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: .12});
    document.querySelectorAll(".section-header, .ride-card, .product-card, .values-grid article, .quote-grid blockquote, .contact-form, .info-panels article").forEach(el => observer.observe(el));
  }

  const toast = document.createElement("div");
  toast.className = "shop-toast";
  toast.setAttribute("role", "status");
  toast.hidden = true;
  document.body.append(toast);
  let toastTimer;
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    if (!add || !products[add.dataset.add]) return;
    toast.textContent = products[add.dataset.add].name + " added to your basket.";
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
  });

  const pictures = Array.from(document.querySelectorAll(".gallery-grid a"));
  if (pictures.length) {
    const viewer = document.createElement("dialog");
    viewer.className = "gallery-view";
    viewer.setAttribute("aria-label", "Product image gallery");
    viewer.innerHTML = '<div class="gallery-controls"><button type="button" data-prev>Previous</button><button type="button" data-gallery-close>Close</button><button type="button" data-next>Next</button></div><img alt=""><p aria-live="polite"></p>';
    document.body.append(viewer);
    let selected = 0;
    function showPicture(index) {
      selected = (index + pictures.length) % pictures.length;
      const link = pictures[selected];
      const thumb = link.querySelector("img");
      viewer.querySelector("img").src = link.href;
      viewer.querySelector("img").alt = thumb.alt;
      viewer.querySelector("p").textContent = (selected + 1) + " / " + pictures.length + " — " + thumb.alt;
    }
    pictures.forEach((link, index) => link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      showPicture(index);
      viewer.showModal();
    }));
    viewer.querySelector("[data-gallery-close]").addEventListener("click", () => viewer.close());
    viewer.querySelector("[data-prev]").addEventListener("click", () => showPicture(selected - 1));
    viewer.querySelector("[data-next]").addEventListener("click", () => showPicture(selected + 1));
    viewer.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") showPicture(selected - 1);
      if (event.key === "ArrowRight") showPicture(selected + 1);
    });
    viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  }
})();

/* Optional desktop pointer and motion effects */
(function () {
  const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let ring, frame, x = 0, y = 0, rx = 0, ry = 0;
  function removeRing() {
    if (ring) ring.remove();
    ring = null;
    if (frame) cancelAnimationFrame(frame);
    frame = null;
  }
  function follow() {
    if (!ring) return;
    rx += (x - rx) * .2;
    ry += (y - ry) * .2;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    if (Math.abs(x - rx) + Math.abs(y - ry) > .15) frame = requestAnimationFrame(follow);
    else frame = null;
  }
  document.addEventListener("pointermove", event => {
    if (!motion.matches || event.pointerType !== "mouse") return;
    if (!ring) {
      ring = document.createElement("div");
      ring.className = "pointer-ring";
      ring.setAttribute("aria-hidden", "true");
      document.body.append(ring);
      rx = event.clientX; ry = event.clientY;
    }
    x = event.clientX; y = event.clientY;
    ring.classList.add("active");
    ring.classList.toggle("over-link", !!event.target.closest("a,button,summary"));
    ring.classList.toggle("over-input", !!event.target.closest("input,textarea,select,[contenteditable]"));
    if (!frame) frame = requestAnimationFrame(follow);
  }, {passive:true});
  document.addEventListener("pointerout", event => {
    if (!event.relatedTarget && ring) ring.classList.remove("active");
  });
  window.addEventListener("blur", () => { if (ring) ring.classList.remove("active"); });
  motion.addEventListener("change", () => { if (!motion.matches) removeRing(); });
  document.addEventListener("pointerdown", event => {
    if (!motion.matches || event.pointerType !== "mouse" || event.button !== 0) return;
    if (ring) ring.classList.add("pressed");
    const pulse = document.createElement("span");
    pulse.className = "pointer-pulse";
    pulse.setAttribute("aria-hidden", "true");
    pulse.style.left = event.clientX + "px";
    pulse.style.top = event.clientY + "px";
    document.body.append(pulse);
    setTimeout(() => pulse.remove(), 600);
    const button = event.target.closest(".button,.product-action");
    if (button) {
      const bounds = button.getBoundingClientRect();
      const wave = document.createElement("span");
      wave.className = "click-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.left = event.clientX - bounds.left + "px";
      wave.style.top = event.clientY - bounds.top + "px";
      button.append(wave);
      setTimeout(() => wave.remove(), 600);
    }
  }, {passive:true});
  window.addEventListener("pointerup", () => { if (ring) ring.classList.remove("pressed"); });
  document.querySelectorAll(".banner-text,.product-card,.ride-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const box = card.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      card.style.setProperty("--mouse-x", (px * 100) + "%");
      card.style.setProperty("--mouse-y", (py * 100) + "%");
      if (!card.matches(".banner-text")) {
        const dx = px - .5, dy = py - .5;
        card.style.setProperty("--tilt-axis", (-dy) + " " + dx + " 0");
        card.style.setProperty("--tilt-angle", Math.min(5, Math.hypot(dx,dy)*8) + "deg");
        card.classList.add("tilt-on");
      }
    }, {passive:true});
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-angle","0deg");
    });
  });
  document.addEventListener("click", event => {
    if (event.target.closest("[data-add]")) {
      document.querySelectorAll(".cart-count").forEach(badge => {
        badge.classList.remove("bump");
        requestAnimationFrame(() => badge.classList.add("bump"));
      });
    }
  });
  const picture = document.querySelector(".gallery-view img");
  if (picture) picture.addEventListener("load", () => {
    picture.classList.remove("gallery-change");
    requestAnimationFrame(() => picture.classList.add("gallery-change"));
  });
})();

/* Midnight Racing interactions */
(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const mouse = matchMedia("(hover:hover) and (pointer:fine)");
  const hero = document.querySelector(".home-banner");
  const spotlight = document.createElement("div");
  spotlight.className = "race-spotlight"; spotlight.setAttribute("aria-hidden","true"); document.body.append(spotlight);
  document.addEventListener("pointermove", e => {
    if (!motion.matches || !mouse.matches || e.pointerType !== "mouse") return;
    spotlight.style.setProperty("--spot-x",e.clientX+"px"); spotlight.style.setProperty("--spot-y",e.clientY+"px");
    const image = e.target.closest(".product-image");
    if (image) {
      const r = image.getBoundingClientRect();
      image.style.setProperty("--zoom-x",(e.clientX-r.left)/r.width*100+"%");
      image.style.setProperty("--zoom-y",(e.clientY-r.top)/r.height*100+"%");
    }
  },{passive:true});
  document.querySelectorAll(".button,.product-action,.basket-trigger").forEach(el => {
    el.classList.add("magnetic");
    el.addEventListener("pointermove",e => {
      if (!motion.matches || !mouse.matches || e.pointerType !== "mouse") return;
      const r=el.getBoundingClientRect();
      el.style.setProperty("--mag-x",((e.clientX-r.left-r.width/2)*.13)+"px");
      el.style.setProperty("--mag-y",((e.clientY-r.top-r.height/2)*.16)+"px");
    });
    el.addEventListener("pointerleave",()=>{el.style.removeProperty("--mag-x");el.style.removeProperty("--mag-y");});
  });
  if (hero) {
    const photo=hero.querySelector(".banner-photo");
    const wheel=document.createElement("div"); wheel.className="race-wheel"; wheel.setAttribute("aria-hidden","true");
    wheel.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#0b122088" stroke="#65b5ff" stroke-width="5"/><circle cx="50" cy="50" r="35" fill="none" stroke="#a8b4c8" stroke-width="2"/><path d="M50 15V85M15 50H85M25 25L75 75M75 25L25 75" stroke="#a8b4c8" stroke-width="2"/><circle cx="50" cy="50" r="6" fill="#dc263e"/></svg>';
    photo.append(wheel);
    hero.addEventListener("pointermove",e=>{
      if (!motion.matches || !mouse.matches) return;
      const r=hero.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      photo.style.setProperty("--hero-x",x*22+"px");photo.style.setProperty("--hero-y",y*16+"px");photo.style.setProperty("--hero-rotation",x*7+"deg");
    });
    hero.addEventListener("pointerleave",()=>["--hero-x","--hero-y","--hero-rotation"].forEach(k=>photo.style.removeProperty(k)));
    addEventListener("scroll",()=>{if(motion.matches)wheel.style.setProperty("--wheel-angle",scrollY*.32+"deg");},{passive:true});
    const canvas=document.createElement("canvas");canvas.className="race-particles";canvas.setAttribute("aria-hidden","true");hero.append(canvas);
    const ctx=canvas.getContext("2d"); let px=-1000,py=-1000;
    const stars=Array.from({length:34},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*1.5}));
    function particles(){
      if(!ctx||!motion.matches||!mouse.matches)return;
      const w=hero.clientWidth,h=hero.clientHeight;canvas.width=w;canvas.height=h;
      stars.forEach(s=>{let x=s.x*w,y=s.y*h,dx=x-px,dy=y-py,d=Math.hypot(dx,dy);if(d<120&&d>0){x+=dx/d*(120-d)*.42;y+=dy/d*(120-d)*.42;}ctx.fillStyle=d<120?"#65b5ff":"#a8b4c87a";ctx.beginPath();ctx.arc(x,y,s.r,0,Math.PI*2);ctx.fill();});
    }
    hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;particles();});hero.addEventListener("pointerleave",()=>{px=py=-1000;particles();});addEventListener("resize",particles);particles();
    const stats=document.createElement("section");stats.className="race-stats";stats.setAttribute("aria-label","Shop range");
    stats.innerHTML='<div class="race-stat"><strong data-count="3">3</strong><span>Riding types</span></div><div class="race-stat"><strong data-count="5">5</strong><span>Shop departments</span></div><div class="race-stat"><strong data-count="'+Object.keys(products).length+'">'+Object.keys(products).length+'</strong><span>Product listings</span></div>';
    document.querySelector("#ride-types").after(stats);
    if(motion.matches && "IntersectionObserver" in window){const obs=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,end=Number(el.dataset.count),start=performance.now();function tick(t){const f=Math.min((t-start)/800,1);el.textContent=Math.round(end*(1-(1-f)**3));if(f<1&&motion.matches)requestAnimationFrame(tick);else el.textContent=end;}requestAnimationFrame(tick);obs.unobserve(el);});});stats.querySelectorAll("[data-count]").forEach(el=>obs.observe(el));}
  }
  document.addEventListener("click",e=>{
    const add=e.target.closest("[data-add]");if(!add||!motion.matches||add.disabled)return;
    const img=add.closest(".product-card")?.querySelector("img"),basket=document.querySelector(".basket-trigger");if(!img||!basket)return;
    const a=img.getBoundingClientRect(),b=basket.getBoundingClientRect(),fly=img.cloneNode();fly.className="basket-flight";fly.alt="";fly.setAttribute("aria-hidden","true");Object.assign(fly.style,{left:a.left+"px",top:a.top+"px",width:a.width+"px",height:a.height+"px"});document.body.append(fly);
    if(!fly.animate){fly.remove();return;}const anim=fly.animate([{transform:"translate(0,0) scale(1)",opacity:.95},{transform:"translate("+(b.left+b.width/2-a.left-a.width/2)+"px,"+(b.top+b.height/2-a.top-a.height/2)+"px) scale(.08)",opacity:0}],{duration:650,easing:"cubic-bezier(.2,.7,.2,1)"});anim.onfinish=()=>fly.remove();anim.oncancel=()=>fly.remove();
  });
})();

/* View genuine product photography at full size. */
(() => {
  const previews=document.querySelectorAll(".product-preview");
  if(!previews.length)return;
  const viewer=document.createElement("dialog");
  viewer.className="gallery-view product-photo-view";
  viewer.setAttribute("aria-label","Product photograph");
  viewer.innerHTML='<div class="gallery-controls"><button type="button" data-close-photo>Close ×</button></div><img alt=""><p></p>';
  document.body.append(viewer);
  previews.forEach(button=>button.addEventListener("click",()=>{
    const img=button.querySelector("img"),large=viewer.querySelector("img");
    large.src=img.src;large.alt=img.alt;viewer.querySelector("p").textContent=img.alt;
    viewer.showModal();
  }));
  viewer.querySelector("[data-close-photo]").addEventListener("click",()=>viewer.close());
  viewer.addEventListener("click",event=>{if(event.target===viewer)viewer.close();});
})();

// Keep one department menu open at a time.
const storeMenus = [...document.querySelectorAll(".store-menu")];
storeMenus.forEach(menu => menu.querySelector("summary").addEventListener("click", () => {
  storeMenus.forEach(other => { if (other !== menu) other.open = false; });
}));
document.addEventListener("click", event => {
  storeMenus.forEach(menu => { if (!menu.contains(event.target)) menu.open = false; });
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const openMenu = storeMenus.find(menu => menu.open);
  if (openMenu) { openMenu.open = false; openMenu.querySelector("summary").focus(); }
});

// Change the photo and shop link together when browsing featured collections.
const heroSwitcher = document.querySelector(".hero-switcher");
if (heroSwitcher) {
  const heroImage = document.querySelector(".store-hero .banner-photo img");
  const heroTitle = document.querySelector(".store-hero h1");
  const heroIntro = document.querySelector(".store-hero .intro-text");
  const heroLink = document.querySelector("[data-hero-link]");
  const heroStatus = heroSwitcher.querySelector("[data-hero-status]");
  const collections = [
    { image:heroImage.getAttribute("src"), alt:heroImage.alt, title:heroTitle.textContent, intro:heroIntro.textContent, url:heroLink.getAttribute("href"), label:"Shop all gear" },
    { image:"images/bikes/road.jpg", alt:"Road cyclist on tarmac", title:"Gear for the open road.", intro:"Find road-ready tyres, lighting and kit for your next ride.", url:"shop.html?bike=road#products", label:"Shop road gear" },
    { image:"images/bikes/mountain.jpg", alt:"Mountain cyclist on a rocky trail", title:"Ready for the trail.", intro:"Explore bike parts and equipment for mountain riding.", url:"shop.html?bike=mountain#products", label:"Shop mountain bike gear" }
  ];
  let slide = 0;
  heroSwitcher.hidden = false;
  heroSwitcher.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
    slide = (slide + Number(button.dataset.heroStep) + collections.length) % collections.length;
    const collection = collections[slide];
    heroImage.src = collection.image;
    heroImage.alt = collection.alt;
    heroTitle.textContent = collection.title;
    heroIntro.textContent = collection.intro;
    heroLink.href = collection.url;
    heroLink.textContent = collection.label;
    heroStatus.textContent = (slide + 1) + " / " + collections.length;
  }));
}
