/* Bondline analytical lab: chemicals, organic compounds, containers and ready-made samples (v1.50). No DOM.
   Spectral data are typical textbook values, rounded. Where a compound has no stored data, values are estimated from its structure. */
(function (root) {
  'use strict';
  var A = root.ANA, COMP = A.COMP;
  // ---------- organic compounds. pk/z: acid–base; lp: log P; ri: retention index; uv/fl/ir/ra/ms: spectra; pr: paper Rf (butan-1-ol, ethanoic acid, water); rot: specific rotation ----------
  var O = {};
  function o(id, name, f, x) { x = x || {}; x.id = id; x.name = name; x.f = f; x.el = A.parse(f); x.M = A.mass(x.el); O[id] = x; COMP['o:' + id] = { z: x.z || 0, pk: x.pk, el: {}, n: name, L: 30, org: id }; return x; }
  // solvents and small liquids
  o('ethanol', 'Ethanol', 'C2H6O', { liq: .789, bp: 78, lp: -.31, ri: 430, hbd: 1, ir: [[3340, .65, 130], [2972, .45, 28], [1450, .2, 18], [1380, .2, 12], [1087, .45, 14], [1045, .75, 16], [879, .35, 10]], ra: [[884, 1], [1054, .4], [1097, .35], [1455, .5], [2930, 1]], ms: [[46, 22], [45, 52], [31, 100], [29, 23], [27, 24]] });
  o('methanol', 'Methanol', 'CH4O', { liq: .792, bp: 65, lp: -.77, ri: 360, hbd: 1, ir: [[3330, .65, 130], [2945, .35, 24], [2833, .35, 18], [1450, .2, 25], [1022, .9, 18]], ra: [[1035, 1], [1452, .3], [2835, .9], [2943, .8]], ms: [[32, 67], [31, 100], [29, 45], [15, 13]] });
  o('propan2ol', 'Propan-2-ol', 'C3H8O', { liq: .786, bp: 82, lp: .05, ri: 485, hbd: 1, ir: [[3340, .6, 130], [2970, .55, 25], [1378, .35, 12], [1128, .55, 14], [950, .6, 12]], ra: [[819, 1], [954, .3], [1452, .4], [2923, .9]], ms: [[60, 1], [59, 4], [45, 100], [43, 17], [27, 16]] });
  o('butan1ol', 'Butan-1-ol', 'C4H10O', { liq: .81, bp: 118, lp: .88, ri: 660, hbd: 1, ms: [[74, 1], [56, 100], [43, 60], [41, 62], [31, 85]] });
  o('m3butanol', '3-Methylbutan-1-ol', 'C5H12O', { liq: .81, bp: 131, lp: 1.16, ri: 734, hbd: 1, ms: [[70, 55], [55, 100], [42, 85], [41, 75], [31, 30]] });
  o('propanone', 'Propanone (acetone)', 'C3H6O', { liq: .785, bp: 56, lp: -.24, ri: 500, uv: [[275, 13, 20]], ir: [[3004, .12, 18], [1712, .9, 14], [1420, .3, 16], [1361, .55, 12], [1220, .6, 14], [530, .4, 12]], ra: [[787, 1], [1068, .2], [1430, .2], [1710, .4], [2925, 1]], ms: [[58, 28], [43, 100], [42, 8], [15, 25]] });
  o('ethylethanoate', 'Ethyl ethanoate', 'C4H8O2', { liq: .902, bp: 77, lp: .73, ri: 612, uv: [[207, 60, 12]], ir: [[2985, .25, 22], [1739, .9, 14], [1373, .45, 12], [1235, .9, 22], [1045, .6, 14]], ra: [[634, .8], [847, .7], [1115, .3], [1454, .4], [1736, .4], [2942, 1]], ms: [[88, 6], [73, 5], [70, 13], [61, 16], [45, 15], [43, 100], [29, 20]] });
  o('hexane', 'Hexane', 'C6H14', { liq: .659, bp: 69, lp: 3.9, ri: 600, ir: [[2957, .8, 18], [2923, .85, 18], [2857, .6, 16], [1466, .4, 14], [1378, .25, 10], [725, .15, 10]], ms: [[86, 15], [57, 100], [56, 45], [43, 75], [41, 70], [29, 60]] });
  o('octane', 'Octane', 'C8H18', { liq: .703, bp: 126, lp: 5.2, ri: 800, ms: [[114, 6], [85, 27], [71, 21], [57, 33], [43, 100], [41, 43]] });
  o('isooctane', '2,2,4-Trimethylpentane', 'C8H18', { liq: .69, bp: 99, lp: 4.1, ri: 690, ms: [[99, 5], [57, 100], [56, 32], [43, 24], [41, 28]] });
  o('decane', 'Decane', 'C10H22', { liq: .73, bp: 174, lp: 6.2, ri: 1000, ms: [[142, 5], [99, 6], [85, 22], [71, 32], [57, 85], [43, 100]] });
  o('undecane', 'Undecane', 'C11H24', { liq: .74, bp: 196, lp: 6.9, ri: 1100, ms: [[156, 4], [85, 28], [71, 42], [57, 95], [43, 100]] });
  o('dodecane', 'Dodecane', 'C12H26', { liq: .75, bp: 216, lp: 7.5, ri: 1200, ms: [[170, 4], [85, 35], [71, 55], [57, 100], [43, 90]] });
  o('benzene', 'Benzene', 'C6H6', { liq: .877, bp: 80, lp: 2.13, ri: 654, uv: [[255, 215, 3], [249, 170, 2.6], [261, 130, 2.6], [243, 100, 2.6], [204, 7400, 7]], fl: [[255, 8], [283, 12], .06], ir: [[3036, .4, 14], [1479, .6, 8], [1036, .35, 8], [674, 1, 10]], ra: [[992, 1], [1178, .15], [3062, .8]], ms: [[78, 100], [77, 24], [52, 19], [51, 18], [50, 15]] });
  o('toluene', 'Toluene', 'C7H8', { liq: .867, bp: 111, lp: 2.73, ri: 763, uv: [[261, 225, 3.5], [268, 200, 2.4], [207, 9300, 7]], ir: [[3027, .3, 16], [2920, .25, 18], [1605, .25, 8], [1496, .5, 8], [1460, .3, 10], [728, .9, 9], [694, .75, 8]], ra: [[521, .3], [786, .6], [1004, 1], [1030, .3], [1211, .3], [3055, .7]], ms: [[92, 62], [91, 100], [65, 12], [51, 7], [39, 12]] });
  o('ethylbenzene', 'Ethylbenzene', 'C8H10', { liq: .867, bp: 136, lp: 3.15, ri: 855, uv: [[261, 220, 5]], ms: [[106, 30], [91, 100], [77, 8], [65, 9], [51, 11]] });
  o('pxylene', '1,4-Dimethylbenzene (p-xylene)', 'C8H10', { liq: .861, bp: 138, lp: 3.15, ri: 865, uv: [[269, 500, 5], [275, 480, 3]], ms: [[106, 62], [105, 28], [91, 100], [77, 11], [51, 8]] });
  o('oxylene', '1,2-Dimethylbenzene (o-xylene)', 'C8H10', { liq: .88, bp: 144, lp: 3.12, ri: 887, uv: [[263, 250, 6]], ms: [[106, 58], [105, 24], [91, 100], [77, 12], [51, 9]] });
  o('naphthalene', 'Naphthalene', 'C10H8', { bp: 218, lp: 3.3, ri: 1182, sw: .03, uv: [[275, 5600, 9], [221, 110000, 5]], fl: [[275, 10], [325, 14], .23], ra: [[1382, 1], [764, .5], [1020, .3], [1577, .3], [514, .4]], ms: [[128, 100], [127, 13], [129, 11], [102, 8], [51, 7]] });
  o('dcm', 'Dichloromethane', 'CH2Cl2', { liq: 1.33, bp: 40, lp: 1.25, ri: 520, ir: [[1265, .5, 10], [735, 1, 16], [703, .35, 10]], ms: [[84, 65], [86, 42], [88, 7], [49, 100], [51, 31]] });
  o('chloroform', 'Trichloromethane', 'CHCl3', { liq: 1.49, bp: 61, lp: 1.97, ri: 610, ir: [[3019, .15, 10], [1215, .55, 10], [743, 1, 18], [667, .4, 9]], ms: [[83, 100], [85, 65], [87, 11], [47, 25], [118, 2]] });
  // everyday and pharmaceutical compounds
  o('caffeine', 'Caffeine', 'C8H10N4O2', { lp: -.07, lk: 1.15, ri: 1810, pr: .72, sw: 21.6, si: 5.6, uv: [[273, 9800, 13], [205, 24000, 12]], ir: [[3112, .1, 14], [2955, .12, 18], [1698, .75, 14], [1645, .9, 16], [1547, .55, 10], [1480, .35, 12], [1237, .4, 12], [743, .6, 9]], ra: [[555, .9], [1328, 1], [1600, .5], [1698, .4], [742, .4]], ms: [[194, 100], [193, 11], [109, 52], [82, 28], [67, 38], [55, 44]] });
  o('paracetamol', 'Paracetamol', 'C8H9NO2', { z: -1, pk: [9.5], lp: .46, lk: .95, ri: 1680, pr: .85, si: 5.0, hbd: 2, sw: 14, uv: [[243, 9900, 14], [280, 1700, 14]], ir: [[3320, .35, 22], [3160, .35, 90], [1650, .8, 13], [1609, .5, 10], [1561, .75, 12], [1505, .85, 11], [1435, .55, 14], [1226, .8, 14], [835, .6, 10]], ra: [[1168, .7], [1236, .7], [1323, 1], [1561, .4], [1611, .7], [1648, .8], [858, .7], [797, .5]], ms: [[151, 38], [109, 100], [80, 15], [43, 25], [53, 8]] });
  o('aspirin', 'Aspirin', 'C9H8O4', { z: -1, pk: [3.5], lp: 1.19, lk: 1.95, ri: 1530, pr: .9, si: 4.4, hbd: 1, sw: 4.6, uv: [[276, 1100, 12], [229, 8700, 11]], ir: [[2870, .3, 230], [1749, .85, 13], [1680, .85, 14], [1604, .45, 9], [1456, .35, 10], [1305, .55, 13], [1182, .9, 12], [915, .5, 14], [752, .6, 9]], ra: [[1044, .7], [1191, .5], [1293, .4], [1606, 1], [1623, .7], [751, .6], [3075, .6]], ms: [[180, 5], [138, 58], [120, 100], [92, 27], [43, 48]] });
  o('ibuprofen', 'Ibuprofen', 'C13H18O2', { z: -1, pk: [4.9], lp: 3.97, lk: 4.0, ri: 1630, pr: .96, si: 2.9, hbd: 1, sw: .021, uv: [[264, 350, 6], [221, 9000, 9]], ir: [[2955, .5, 60], [1710, 1, 16], [1507, .3, 9], [1420, .3, 14], [1230, .65, 16], [936, .4, 22], [779, .4, 9]], ms: [[206, 28], [163, 65], [161, 100], [119, 28], [91, 45]] });
  o('benzoic', 'Benzoic acid', 'C7H6O2', { z: -1, pk: [4.2], lp: 1.87, lk: 2.35, ri: 1170, pr: .92, si: 3.8, hbd: 1, sw: 3.4, uv: [[227, 11000, 11], [273, 900, 9]], ir: [[2850, .35, 260], [1680, .95, 14], [1453, .4, 9], [1423, .5, 10], [1288, .85, 14], [932, .55, 18], [705, .9, 9]], ms: [[122, 85], [105, 100], [77, 72], [51, 30]] });
  o('salicylic', 'Salicylic acid', 'C7H6O3', { z: -2, pk: [2.97, 13.4], comp: 'Sal', lp: 2.26, lk: 2.4, ri: 1310, pr: .93, si: 3.7, hbd: 2, sw: 2.2, uv: [[296, 3500, 14], [230, 7200, 10]], fl: [[300, 20], [410, 28], .3], ir: [[3235, .35, 60], [2860, .3, 200], [1655, .9, 14], [1610, .5, 10], [1444, .7, 11], [1290, .7, 14], [758, .8, 10]], ms: [[138, 58], [120, 100], [92, 75], [64, 25]] });
  o('vitc', 'Ascorbic acid (vitamin C)', 'C6H8O6', { comp: 'Asc', lp: -1.85, lk: -.3, pr: .38, si: 9, hbd: 4, uv: [[265, 14500, 15]], rot: 21, ir: [[3525, .4, 20], [3410, .4, 25], [3315, .45, 40], [1753, .55, 13], [1650, .95, 24], [1312, .7, 14], [1112, .6, 14], [1022, .8, 12]] });
  o('theobromine', 'Theobromine', 'C7H8N4O2', { lp: -.78, lk: .75, ri: 1870, pr: .6, si: 6.2, sw: .33, uv: [[272, 10200, 13]], ms: [[180, 100], [109, 25], [82, 24], [67, 41], [55, 38]] });
  o('aspartame', 'Aspartame', 'C14H18N2O5', { z: -1, pk: [3.1, 7.9], lp: .07, lk: 1.75, pr: .62, si: 8, amine: 1, sw: 10, uv: [[257, 200, 9], [210, 9000, 8]], rot: 15 });
  o('saccharin', 'Saccharin', 'C7H5NO3S', { z: -1, pk: [1.6], lp: .91, lk: 1.0, pr: .7, uv: [[268, 1500, 12], [225, 7800, 9]] });
  o('quinine', 'Quinine', 'C20H24N2O2', { z: 0, pk: [4.3, 8.5], lp: 3.44, lk: 2.4, ri: 2800, pr: .8, si: 6.4, sw: .5, uv: [[331, 5000, 18], [347, 5400, 14], [250, 27000, 14]], fl: [[348, 20], [450, 32], .55], rot: -165 });
  o('fluorescein', 'Fluorescein', 'C20H12O5', { z: -2, pk: [4.4, 6.4], lp: 3.4, lk: 2.6, pr: .8, uv: [[490, 76900, 14], [465, 22000, 16]], fl: [[490, 14], [514, 16], .93] });
  o('rhodamine', 'Rhodamine B', 'C28H30N2O3', { z: 0, pk: [3.2], lp: 2.3, lk: 3.2, pr: .85, uv: [[554, 106000, 15], [520, 32000, 16]], fl: [[554, 15], [580, 17], .5] });
  o('riboflavin', 'Riboflavin (vitamin B2)', 'C17H20N4O6', { lp: -1.5, lk: 1.5, pr: .3, sw: .1, uv: [[445, 12500, 24], [372, 10600, 24], [266, 33000, 13]], fl: [[445, 24], [525, 28], .26], rot: -115 });
  o('nicotine', 'Nicotine', 'C10H14N2', { z: 0, pk: [3.1, 8.0], liq: 1.01, bp: 247, lp: 1.17, lk: 1.4, ri: 1361, pr: .55, uv: [[260, 2900, 11]], ms: [[162, 18], [161, 17], [133, 32], [84, 100], [42, 13]] });
  o('limonene', '(R)-Limonene', 'C10H16', { liq: .841, bp: 176, lp: 4.6, ri: 1031, rot: 123, ms: [[136, 20], [121, 20], [107, 20], [93, 67], [68, 100], [67, 62]] });
  o('linalool', 'Linalool', 'C10H18O', { liq: .87, bp: 198, lp: 2.97, ri: 1099, hbd: 1, ms: [[136, 5], [121, 18], [93, 66], [71, 100], [55, 48], [43, 65]] });
  o('menthol', '(−)-Menthol', 'C10H20O', { bp: 212, lp: 3.4, ri: 1172, hbd: 1, rot: -50, ms: [[138, 28], [123, 28], [95, 77], [81, 85], [71, 100], [55, 45]] });
  o('eugenol', 'Eugenol', 'C10H12O2', { liq: 1.07, bp: 254, lp: 2.3, ri: 1359, hbd: 1, uv: [[281, 3000, 11]], ms: [[164, 100], [149, 32], [131, 22], [103, 20], [77, 18]] });
  o('vanillin', 'Vanillin', 'C8H8O3', { z: -1, pk: [7.4], bp: 285, lp: 1.21, lk: 1.5, ri: 1404, hbd: 1, sw: 10, uv: [[279, 10300, 14], [309, 9800, 14], [231, 15000, 10]], ms: [[152, 95], [151, 100], [123, 18], [109, 20], [81, 22]] });
  o('glucose', 'D-Glucose', 'C6H12O6', { lp: -2.9, lk: -.6, pr: .18, si: 11, hbd: 5, rot: 52.7, sugar: 1, ir: [[3300, .5, 130], [1105, .5, 18], [1030, 1, 30], [995, .8, 14]], ra: [[1125, 1], [1065, .6], [518, .6], [1340, .5]] });
  o('fructose', 'D-Fructose', 'C6H12O6', { lp: -2.8, lk: -.7, pr: .23, si: 11, hbd: 5, rot: -92.4, sugar: 1, ir: [[3390, .5, 130], [1055, 1, 30], [977, .6, 14]] });
  o('sucrose', 'Sucrose', 'C12H22O11', { lp: -3.7, lk: -.65, pr: .14, si: 12, hbd: 8, rot: 66.5, sugar: 1, ir: [[3330, .5, 130], [1050, .9, 24], [990, 1, 16], [925, .35, 10]], ra: [[1126, .8], [850, 1], [836, .9], [1460, .4], [2914, .9]] });
  o('urea', 'Urea', 'CH4N2O', { lp: -2.1, lk: -.6, pr: .42, sw: 1000, ir: [[3428, .6, 40], [3330, .6, 40], [1675, .9, 18], [1590, .8, 20], [1460, .8, 16]], ra: [[1010, 1], [547, .3]] });
  // amino acids (z with all acidic H removed)
  function aa(id, name, f, pk, z, pr, rot, x) { return o(id, name, f, Object.assign({ pk: pk, z: z, pr: pr, rot: rot, amine: 1, lp: -3, lk: -.4, si: 10, aa: 1 }, x || {})); }
  aa('gly', 'Glycine', 'C2H5NO2', [2.34, 9.6], -1, .26, 0); aa('ala', 'L-Alanine', 'C3H7NO2', [2.34, 9.69], -1, .38, 14.6); aa('val', 'L-Valine', 'C5H11NO2', [2.32, 9.62], -1, .60, 28.3); aa('leu', 'L-Leucine', 'C6H13NO2', [2.36, 9.6], -1, .73, 15.6); aa('ser', 'L-Serine', 'C3H7NO3', [2.21, 9.15], -1, .27, 15);
  aa('phe', 'L-Phenylalanine', 'C9H11NO2', [1.83, 9.13], -1, .68, -34.5, { uv: [[257, 200, 6]], fl: [[257, 8], [282, 12], .02], lk: .7 }); aa('tyr', 'L-Tyrosine', 'C9H11NO3', [2.2, 9.11, 10.07], -2, .45, -10, { uv: [[274, 1400, 9]], fl: [[274, 10], [303, 15], .14], lk: .2, sw: .45 }); aa('trp', 'L-Tryptophan', 'C11H12N2O2', [2.38, 9.39], -1, .50, -31.5, { uv: [[280, 5600, 11], [219, 33000, 8]], fl: [[280, 12], [350, 26], .13], lk: 1.1 });
  aa('asp', 'L-Aspartic acid', 'C4H7NO4', [1.88, 3.65, 9.6], -2, .24, 25.4, { sw: 4.5 }); aa('glu', 'L-Glutamic acid', 'C5H9NO4', [2.19, 4.25, 9.67], -2, .30, 31.5, { sw: 8.6 }); aa('lys', 'L-Lysine', 'C6H14N2O2', [2.18, 8.95, 10.53], -1, .14, 26); aa('arg', 'L-Arginine', 'C6H14N4O2', [2.17, 9.04, 12.48], -1, .20, 27); aa('his', 'L-Histidine', 'C6H9N3O2', [1.82, 6.0, 9.17], -1, .11, -39); aa('cys', 'L-Cysteine', 'C3H7NO2S', [1.96, 8.18, 10.28], -2, .16, 9);
  // dyes and pigments
  function dye(id, name, f, uv, pr, x) { return o(id, name, f, Object.assign({ uv: uv, pr: pr, dye: 1 }, x || {})); }
  dye('e102', 'Tartrazine (E102)', 'C16H12N4O9S2', [[427, 27300, 38], [257, 25000, 20]], .16, { z: -3, pk: [-2, -1, 9.4], lp: -4, lk: .3 }); dye('e110', 'Sunset yellow (E110)', 'C16H12N2O7S2', [[482, 25000, 36], [235, 21000, 18]], .30, { z: -2, pk: [-2, -1], lp: -3, lk: .8 }); dye('e124', 'Ponceau 4R (E124)', 'C20H14N2O10S3', [[507, 25000, 34], [334, 7000, 22]], .20, { z: -3, pk: [-3, -2, -1], lp: -3.5, lk: .7 }); dye('e129', 'Allura red (E129)', 'C18H16N2O8S2', [[504, 25900, 36], [315, 9000, 22]], .40, { z: -2, pk: [-2, -1], lp: -2.5, lk: 1.3 }); dye('e133', 'Brilliant blue (E133)', 'C37H36N2O9S3', [[629, 130000, 17], [595, 28000, 20], [408, 25000, 14]], .62, { z: -2, pk: [-3, -2], lp: -1, lk: 2.1 });
  dye('mb', 'Methylene blue', 'C16H18N3SCl', [[664, 78000, 18], [612, 38000, 22], [291, 40000, 11]], .5, { lp: -.1, lk: 1.9 });
  dye('carotene', 'β-Carotene', 'C40H56', [[450, 110000, 12], [477, 95000, 11], [425, 65000, 13]], .97, { lp: 13, lk: 9, si: -.6, sw: 1e-6, ra: [[1008, .3], [1157, .9], [1525, 1]] }); dye('chla', 'Chlorophyll a', 'C55H72MgN4O5', [[429, 95000, 13], [662, 80000, 11], [410, 60000, 13]], .85, { lp: 11, lk: 8, si: 2.4, sw: 1e-6, fl: [[430, 16], [670, 14], .3] }); dye('chlb', 'Chlorophyll b', 'C55H70MgN4O6', [[453, 130000, 13], [644, 47000, 11]], .8, { lp: 10, lk: 7.5, si: 2.9, sw: 1e-6, fl: [[453, 16], [650, 14], .12] }); dye('xantho', 'Xanthophyll (lutein)', 'C40H56O2', [[445, 125000, 12], [474, 110000, 11], [422, 80000, 13]], .75, { lp: 8.5, lk: 6.8, si: 3.4, sw: 1e-6, ra: [[1008, .3], [1157, .9], [1525, 1]] });
  // water-soluble acids that the solver tracks as ions, linked to their organic entries
  o('ethanoic', 'Ethanoic acid', 'C2H4O2', { comp: 'Ac', liq: 1.049, bp: 118, lp: -.17, lk: .1, ri: 640, pr: .7, hbd: 1, si: 5, uv: [[204, 41, 11]], ir: [[3000, .45, 300], [1710, .95, 18], [1410, .45, 16], [1290, .6, 18], [1013, .3, 12], [935, .4, 24]], ra: [[893, 1], [1660, .4], [2942, 1]], ms: [[60, 75], [45, 90], [43, 100], [15, 20]] });
  o('citric', 'Citric acid', 'C6H8O7', { comp: 'Cit', lp: -1.7, lk: -.2, pr: .45, si: 9, hbd: 4, uv: [[209, 150, 12]], ir: [[3495, .4, 20], [3290, .4, 50], [1745, .85, 14], [1700, .9, 18], [1390, .4, 14], [1175, .7, 16], [780, .5, 14]] }); o('tartaric', 'L-Tartaric acid', 'C4H6O6', { comp: 'Tar', lp: -1.9, lk: -.4, pr: .28, si: 9.5, hbd: 4, rot: 12 }); o('oxalic', 'Ethanedioic (oxalic) acid', 'C2H2O4', { comp: 'Ox', lp: -.8, lk: -.3, pr: .3, si: 9, hbd: 2 });
  var LINK = {}; for (var k0 in O) if (O[k0].comp) LINK[O[k0].comp] = k0; LINK.Bz = 'benzoic';
  // polymers and materials that only make sense as solids: IR and Raman fingerprints
  var MAT = {
    PE: { n: 'Poly(ethene) (LDPE/HDPE)', f: 'C2H4', ir: [[2915, .95, 14], [2848, .85, 12], [1470, .4, 8], [1462, .4, 8], [730, .25, 6], [719, .4, 6]], ra: [[1062, .5], [1128, .5], [1295, .8], [1440, .8], [2848, 1], [2882, 1]] },
    PP: { n: 'Poly(propene)', f: 'C3H6', ir: [[2950, .75, 14], [2917, .85, 14], [2868, .45, 12], [2838, .55, 10], [1455, .6, 10], [1376, .7, 8], [1167, .35, 8], [997, .3, 6], [972, .35, 7]], ra: [[809, .8], [841, .7], [1152, .5], [1330, .5], [1458, .7], [2883, 1]] },
    PS: { n: 'Poly(phenylethene) (polystyrene)', f: 'C8H8', ir: [[3025, .3, 12], [2920, .45, 18], [2850, .25, 14], [1601, .25, 7], [1492, .5, 7], [1452, .5, 8], [1028, .3, 8], [753, .75, 9], [695, 1, 9]], ra: [[621, .3], [1001, 1], [1031, .4], [1602, .4], [3054, .9]] },
    PET: { n: 'PET (polyester)', f: 'C10H8O4', ir: [[2965, .08, 20], [1713, 1, 13], [1408, .3, 8], [1340, .25, 9], [1242, .95, 22], [1094, .9, 20], [1017, .45, 9], [871, .4, 8], [722, .9, 9]], ra: [[632, .4], [857, .5], [1290, .6], [1614, 1], [1726, .9]] },
    PVC: { n: 'PVC', f: 'C2H3Cl', ir: [[2912, .3, 24], [1427, .55, 11], [1331, .45, 12], [1254, .7, 14], [1098, .55, 20], [960, .6, 14], [690, .6, 22], [613, .75, 14]], ra: [[636, 1], [694, .9], [1430, .5], [2914, .8]] },
    PA66: { n: 'Nylon-6,6', f: 'C12H22N2O2', ir: [[3298, .55, 26], [2932, .45, 18], [2858, .35, 14], [1633, 1, 15], [1535, .85, 17], [1464, .3, 11], [1274, .3, 12], [688, .45, 25]], ra: [[1128, .5], [1295, .6], [1440, .8], [1640, .6], [2900, 1]] },
    PMMA: { n: 'PMMA (acrylic)', f: 'C5H8O2', ir: [[2950, .3, 24], [1723, 1, 12], [1435, .45, 13], [1239, .6, 14], [1190, .8, 13], [1142, .95, 14], [985, .4, 10], [750, .35, 8]], ra: [[600, .4], [812, 1], [1451, .6], [1728, .5], [2952, 1]] },
    PTFE: { n: 'PTFE', f: 'C2F4', ir: [[1201, 1, 18], [1146, 1, 18], [638, .4, 10], [554, .4, 9], [503, .6, 9]], ra: [[292, .7], [385, .7], [734, 1], [1380, .5]] },
    cellulose: { n: 'Cellulose (cotton, paper)', f: 'C6H10O5', ir: [[3330, .55, 110], [2895, .2, 40], [1428, .25, 11], [1315, .25, 10], [1160, .4, 11], [1105, .6, 12], [1030, 1, 26]], ra: [[380, .5], [1096, 1], [1378, .6], [2895, .9]] },
    diamond: { n: 'Diamond', f: 'C', d: 3.51, ra: [[1332, 1, 2]], xrd: ['dia', 3.567, 6], ir: [[2160, .15, 120]] }, graphite: { n: 'Graphite', f: 'C', ra: [[1350, .25, 22], [1581, 1, 11], [2700, .6, 30]], lines: [[26.5, 100], [42.4, 4], [44.5, 6], [54.7, 8]] },
    moissanite: { n: 'Moissanite (SiC)', f: 'SiC', d: 3.21, ra: [[767, .4, 3], [789, 1, 3], [967, .6, 4]], ir: [[800, 1, 60]] }, cz: { n: 'Cubic zirconia', f: 'ZrO2', d: 5.8, ra: [[150, .3, 40], [260, .4, 35], [470, .4, 35], [615, 1, 45]], xrd: ['fl', 5.14, 40, 8] },
    quartz: { n: 'Quartz (sand)', f: 'SiO2', ra: [[128, .5, 5], [206, .5, 14], [464, 1, 5]], ir: [[1080, 1, 40], [797, .35, 9], [778, .3, 9], [694, .15, 7]], lines: [[20.9, 22], [26.6, 100], [36.5, 8], [39.5, 8], [50.1, 14], [60.0, 9]] },
    rutile: { n: 'Titanium dioxide (rutile)', f: 'TiO2', ra: [[143, .1, 6], [447, .9, 18], [612, 1, 17]], ir: [[640, 1, 90]], lines: [[27.4, 100], [36.1, 50], [41.2, 25], [54.3, 60], [56.6, 20]] }, anatase: { n: 'Titanium dioxide (anatase)', f: 'TiO2', ra: [[144, 1, 5], [197, .06, 6], [399, .3, 11], [516, .3, 10], [639, .35, 12]], ir: [[600, 1, 100]], lines: [[25.3, 100], [37.8, 20], [48.0, 35], [53.9, 20], [55.1, 20], [62.7, 14]] },
    leadwhite: { n: 'Lead white', f: 'Pb3C2H2O8', ra: [[1050, 1, 4], [1055, .7, 4], [415, .2, 10]], ir: [[3535, .2, 12], [1395, 1, 55], [1045, .2, 8], [682, .4, 9]] }, ultramarine: { n: 'Ultramarine', f: 'Na7Al6Si6O24S3', ra: [[258, .15, 8], [548, 1, 8], [1096, .4, 14]], ir: [[990, 1, 60]] }, vermilion: { n: 'Vermilion (HgS)', f: 'HgS', ra: [[253, 1, 5], [284, .2, 7], [343, .4, 8]] }, linseed: { n: 'Dried linseed oil', f: 'C57H98O6', ir: [[2925, .7, 20], [2854, .5, 14], [1740, 1, 20], [1460, .3, 12], [1163, .6, 26]], ra: [[1442, .8, 14], [1660, .5, 14], [1745, .3, 14], [2900, 1, 40]] }
  };

  // ---------- chemicals you can pick up: id, name, formula, components, options ----------
  var CH = {}, LIST = [];
  function c(id, name, f, t, x) { x = x || {}; x.id = id; x.name = name; x.f = f; x.t = t; x.M = x.M || A.mass(A.parse(f)); CH[id] = x; LIST.push(x); return x; }
  c('HCl', 'Hydrochloric acid', 'HCl', { Cl: 1 }, { sol: 12 }); c('H2SO4', 'Sulfuric acid', 'H2SO4', { SO4: 1 }, { sol: 18 }); c('HNO3', 'Nitric acid', 'HNO3', { NO3: 1 }, { sol: 16 }); c('CH3COOH', 'Ethanoic (acetic) acid', 'C2H4O2', { Ac: 1 }, { sol: 17.4 }); c('H3PO4', 'Phosphoric acid', 'H3PO4', { PO4: 1 }, { sol: 14.8 }); c('NH3', 'Ammonia solution', 'NH3', { NH3: 1 }, { sol: 15 }); c('H2O2', 'Hydrogen peroxide', 'H2O2', { H2O2: 1 }, { sol: 9.8 }); c('HCOOH', 'Methanoic acid', 'CH2O2', { For: 1 }, { sol: 23 }); c('NaClO', 'Sodium chlorate(I) (bleach)', 'NaClO', { Na: 1, ClO: 1, Cl: 1 }, { sol: 1.8 }); c('Br2', 'Bromine water', 'Br2', { Br2: 1 }, { sol: .2 }); c('Cl2', 'Chlorine water', 'Cl2', { Cl2: 1 }, { sol: .09 });
  function salts(rows) { rows.forEach(function (r) { c(r[0], r[1], r[2] || r[0], r[3], { col: r[4] }); }); }
  salts([
    ['NaOH', 'Sodium hydroxide', 0, { Na: 1 }], ['KOH', 'Potassium hydroxide', 0, { K: 1 }], ['Ca(OH)2', 'Calcium hydroxide', 0, { Ca: 1 }], ['Ba(OH)2', 'Barium hydroxide', 0, { Ba: 1 }], ['CaO', 'Calcium oxide', 0, { Ca: 1 }], ['MgO', 'Magnesium oxide', 0, { Mg: 1 }], ['CuO', 'Copper(II) oxide', 0, { Cu: 1 }, '#1d1d1f'], ['ZnO', 'Zinc oxide', 0, { Zn: 1 }], ['Fe2O3', 'Iron(III) oxide', 0, { Fe3: 2 }, '#8f3a1c'],
    ['NaCl', 'Sodium chloride', 0, { Na: 1, Cl: 1 }], ['KCl', 'Potassium chloride', 0, { K: 1, Cl: 1 }], ['NaBr', 'Sodium bromide', 0, { Na: 1, Br: 1 }], ['KBr', 'Potassium bromide', 0, { K: 1, Br: 1 }], ['KI', 'Potassium iodide', 0, { K: 1, I: 1 }], ['NaI', 'Sodium iodide', 0, { Na: 1, I: 1 }], ['NaF', 'Sodium fluoride', 0, { Na: 1, F: 1 }], ['LiCl', 'Lithium chloride', 0, { Li: 1, Cl: 1 }], ['NH4Cl', 'Ammonium chloride', 0, { NH3: 1, Cl: 1 }], ['CaCl2', 'Calcium chloride', 0, { Ca: 1, Cl: 2 }], ['MgCl2', 'Magnesium chloride', 0, { Mg: 1, Cl: 2 }], ['SrCl2', 'Strontium chloride', 0, { Sr: 1, Cl: 2 }], ['BaCl2.2H2O', 'Barium chloride dihydrate', 0, { Ba: 1, Cl: 2 }], ['ZnCl2', 'Zinc chloride', 0, { Zn: 1, Cl: 2 }], ['CuCl2.2H2O', 'Copper(II) chloride dihydrate', 0, { Cu: 1, Cl: 2 }, '#4fb7a5'], ['FeCl3.6H2O', 'Iron(III) chloride hexahydrate', 0, { Fe3: 1, Cl: 3 }, '#d99a3a'], ['FeCl2.4H2O', 'Iron(II) chloride tetrahydrate', 0, { Fe2: 1, Cl: 2 }, '#a8c9a0'], ['CoCl2.6H2O', 'Cobalt(II) chloride hexahydrate', 0, { Co: 1, Cl: 2 }, '#c2376f'], ['NiCl2.6H2O', 'Nickel(II) chloride hexahydrate', 0, { Ni: 1, Cl: 2 }, '#54b06b'], ['MnCl2.4H2O', 'Manganese(II) chloride tetrahydrate', 0, { Mn: 1, Cl: 2 }, '#f0cdd2'], ['CrCl3.6H2O', 'Chromium(III) chloride hexahydrate', 0, { Cr3: 1, Cl: 3 }, '#3e7a56'], ['AlCl3.6H2O', 'Aluminium chloride hexahydrate', 0, { Al: 1, Cl: 3 }],
    ['Na2SO4', 'Sodium sulfate', 0, { Na: 2, SO4: 1 }], ['K2SO4', 'Potassium sulfate', 0, { K: 2, SO4: 1 }], ['(NH4)2SO4', 'Ammonium sulfate', 0, { NH3: 2, SO4: 1 }], ['MgSO4.7H2O', 'Magnesium sulfate heptahydrate (Epsom salt)', 0, { Mg: 1, SO4: 1 }], ['CuSO4.5H2O', 'Copper(II) sulfate pentahydrate', 0, { Cu: 1, SO4: 1 }, '#1f6fd6'], ['CuSO4', 'Copper(II) sulfate, anhydrous', 0, { Cu: 1, SO4: 1 }, '#eef0ee'], ['ZnSO4.7H2O', 'Zinc sulfate heptahydrate', 0, { Zn: 1, SO4: 1 }], ['FeSO4.7H2O', 'Iron(II) sulfate heptahydrate', 0, { Fe2: 1, SO4: 1 }, '#8fc7ae'], ['(NH4)2Fe(SO4)2.6H2O', 'Ammonium iron(II) sulfate', 'N2H8FeS2O8.6H2O', { NH3: 2, Fe2: 1, SO4: 2 }, '#a9d6c6'], ['NiSO4.6H2O', 'Nickel(II) sulfate hexahydrate', 0, { Ni: 1, SO4: 1 }, '#2f9f8a'], ['MnSO4.H2O', 'Manganese(II) sulfate monohydrate', 0, { Mn: 1, SO4: 1 }, '#f2d3d6'], ['Al2(SO4)3', 'Aluminium sulfate', 0, { Al: 2, SO4: 3 }], ['KAl(SO4)2.12H2O', 'Potassium aluminium sulfate (alum)', 0, { K: 1, Al: 1, SO4: 2 }], ['CaSO4.2H2O', 'Calcium sulfate dihydrate (gypsum)', 0, { Ca: 1, SO4: 1 }], ['NaHSO4', 'Sodium hydrogensulfate', 0, { Na: 1, SO4: 1 }],
    ['NaNO3', 'Sodium nitrate', 0, { Na: 1, NO3: 1 }], ['KNO3', 'Potassium nitrate', 0, { K: 1, NO3: 1 }], ['NaNO2', 'Sodium nitrite', 0, { Na: 1, NO2: 1 }], ['NH4NO3', 'Ammonium nitrate', 0, { NH3: 1, NO3: 1 }], ['AgNO3', 'Silver nitrate', 0, { Ag: 1, NO3: 1 }], ['Pb(NO3)2', 'Lead(II) nitrate', 0, { Pb: 1, NO3: 2 }], ['Ba(NO3)2', 'Barium nitrate', 0, { Ba: 1, NO3: 2 }], ['Ca(NO3)2', 'Calcium nitrate', 0, { Ca: 1, NO3: 2 }], ['Sr(NO3)2', 'Strontium nitrate', 0, { Sr: 1, NO3: 2 }], ['Mg(NO3)2', 'Magnesium nitrate', 0, { Mg: 1, NO3: 2 }], ['Zn(NO3)2', 'Zinc nitrate', 0, { Zn: 1, NO3: 2 }], ['Cu(NO3)2', 'Copper(II) nitrate', 0, { Cu: 1, NO3: 2 }, '#2f77d6'], ['Fe(NO3)3.9H2O', 'Iron(III) nitrate nonahydrate', 0, { Fe3: 1, NO3: 3 }, '#d8cbe0'], ['Co(NO3)2.6H2O', 'Cobalt(II) nitrate hexahydrate', 0, { Co: 1, NO3: 2 }, '#c23a52'], ['Cd(NO3)2', 'Cadmium nitrate', 0, { Cd: 1, NO3: 2 }], ['Al(NO3)3', 'Aluminium nitrate', 0, { Al: 1, NO3: 3 }], ['Cr(NO3)3', 'Chromium(III) nitrate', 0, { Cr3: 1, NO3: 3 }, '#4a4a78'],
    ['Na2CO3', 'Sodium carbonate', 0, { Na: 2, CO3: 1 }], ['Na2CO3.10H2O', 'Sodium carbonate decahydrate (washing soda)', 0, { Na: 2, CO3: 1 }], ['NaHCO3', 'Sodium hydrogencarbonate', 0, { Na: 1, CO3: 1 }], ['K2CO3', 'Potassium carbonate', 0, { K: 2, CO3: 1 }], ['CaCO3', 'Calcium carbonate', 0, { Ca: 1, CO3: 1 }], ['MgCO3', 'Magnesium carbonate', 0, { Mg: 1, CO3: 1 }], ['CuCO3', 'Copper(II) carbonate', 0, { Cu: 1, CO3: 1 }, '#5fb59b'], ['ZnCO3', 'Zinc carbonate', 0, { Zn: 1, CO3: 1 }],
    ['Na3PO4', 'Sodium phosphate', 0, { Na: 3, PO4: 1 }], ['Na2HPO4', 'Disodium hydrogenphosphate', 0, { Na: 2, PO4: 1 }], ['NaH2PO4', 'Sodium dihydrogenphosphate', 0, { Na: 1, PO4: 1 }], ['KH2PO4', 'Potassium dihydrogenphosphate', 0, { K: 1, PO4: 1 }], ['Na2B4O7.10H2O', 'Borax (disodium tetraborate)', 0, { Na: 2, BO3: 4 }], ['H3BO3', 'Boric acid', 0, { BO3: 1 }],
    ['CH3COONa', 'Sodium ethanoate', 'C2H3O2Na', { Na: 1, Ac: 1 }], ['H2C2O4.2H2O', 'Ethanedioic (oxalic) acid dihydrate', 0, { Ox: 1 }], ['Na2C2O4', 'Sodium ethanedioate', 0, { Na: 2, Ox: 1 }], ['Na3C6H5O7', 'Trisodium citrate', 0, { Na: 3, Cit: 1 }], ['C6H8O7', 'Citric acid', 0, { Cit: 1 }], ['C4H6O6', 'Tartaric acid', 0, { Tar: 1 }], ['C6H8O6', 'Ascorbic acid (vitamin C)', 0, { Asc: 1 }], ['C7H6O3', 'Salicylic acid', 0, { Sal: 1 }], ['C7H5O2Na', 'Sodium benzoate', 0, { Na: 1, Bz: 1 }], ['KHP', 'Potassium hydrogenphthalate (KHP)', 'C8H5O4K', { K: 1, 'o:phthalic': 1 }], ['Tris', 'Tris buffer base', 'C4H11NO3', { Tris: 1 }],
    ['KMnO4', 'Potassium manganate(VII)', 0, { K: 1, MnO4: 1 }, '#3b1040'], ['K2Cr2O7', 'Potassium dichromate(VI)', 0, { K: 2, CrO4: 2 }, '#e8641b'], ['K2CrO4', 'Potassium chromate(VI)', 0, { K: 2, CrO4: 1 }, '#f2d21f'], ['I2', 'Iodine', 0, { I2: 1 }, '#2b2433'], ['KIO3', 'Potassium iodate(V)', 0, { K: 1, IO3: 1 }], ['Na2S2O3.5H2O', 'Sodium thiosulfate pentahydrate', 0, { Na: 2, S2O3: 1 }], ['Na2SO3', 'Sodium sulfite', 0, { Na: 2, SO3: 1 }], ['KSCN', 'Potassium thiocyanate', 0, { K: 1, SCN: 1 }], ['K3Fe(CN)6', 'Potassium hexacyanoferrate(III)', 0, { K: 3, FeCN3: 1 }, '#c2321d'], ['K4Fe(CN)6.3H2O', 'Potassium hexacyanoferrate(II)', 0, { K: 4, FeCN4: 1 }, '#ecd66a'], ['Na2EDTA.2H2O', 'EDTA, disodium salt dihydrate', 'C10H14N2Na2O8.2H2O', { Na: 2, EDTA: 1 }], ['DMG', 'Dimethylglyoxime', 'C4H8N2O2', { DMG: 1 }], ['Phen', '1,10-Phenanthroline', 'C12H8N2', { Phen: 1 }], ['Na2SiO3', 'Sodium silicate', 0, { Na: 2, SiO3: 1 }], ['Na2HAsO4', 'Sodium arsenate (standard)', 0, { Na: 2, As: 1 }]
  ]);
  o('phthalic', 'Phthalic acid', 'C8H6O4', { z: -2, pk: [2.95, 5.41], lp: .73, lk: 1.2, uv: [[274, 1300, 10]], pr: .8 });
  [['Mg', 'Magnesium'], ['Al', 'Aluminium'], ['Zn', 'Zinc'], ['Fe', 'Iron'], ['Ni', 'Nickel'], ['Cu', 'Copper'], ['Ag', 'Silver'], ['Pb', 'Lead'], ['Sn', 'Tin'], ['Au', 'Gold'], ['S', 'Sulfur']].forEach(function (m) { var t = {}; t['m:' + m[0]] = 1; c(m[0], m[1] + (m[0] === 'S' ? '' : ' metal'), m[0], t, { col: { Cu: '#b8693d', Au: '#e2b23a', S: '#f2dc3a', Fe: '#6e7378' }[m[0]] || '#b9bdc4' }); });
  for (var kk in O) { var oo = O[kk]; if (oo.comp && CH[{ Ac: 'CH3COOH', Cit: 'C6H8O7', Tar: 'C4H6O6', Asc: 'C6H8O6', Ox: 'H2C2O4.2H2O', Sal: 'C7H6O3' }[oo.comp]]) continue; var tt = {}; tt['o:' + kk] = 1; c('o:' + kk, oo.name, oo.f, tt, { org: kk, liq: oo.liq, M: oo.M, col: oo.dye ? '#7a4b2a' : undefined }); }
  A.PPT.forEach(function (p) { if (!CH[p.f]) { var x = c(p.f, p.n.charAt(0).toUpperCase() + p.n.slice(1), p.f === 'BaC2O4' || p.f === 'CaC2O4' ? p.f : p.f, Object.assign({}, p.c), { col: p.col, ppt: 1 }); if (p.f === 'Ag2O') x.t = { Ag: 2 }; } else if (!CH[p.f].col) CH[p.f].col = p.col; });
  for (var mk0 in MAT) { var mt = {}; mt['x:' + mk0] = 1; c('x:' + mk0, MAT[mk0].n, MAT[mk0].f, mt, { mat: mk0 }); }

  // typed-in molecules: g = BondlineChem.graph() output, ir = BondlineChem.analyse().ir
  function custom(g, ir, label) {
    var id = 'u' + g.smiles.replace(/[^A-Za-z0-9]/g, function (ch) { return ch.charCodeAt(0).toString(36); }).slice(0, 60); if (O[id]) return id;
    var at = g.atoms, adj = g.adj, lp = 0, heavy = at.length, hbd = 0, arC = 0, dbl = 0, polar = 0, pk = null, z = 0, amine = 0;
    at.forEach(function (a, i) {
      var ar = g.arom && g.arom[i];
      if (a.el === 'C') { lp += ar ? .33 : .45; if (ar) arC++; } else if (a.el === 'O') { lp -= a.h ? 1.25 : .8; hbd += a.h ? 1 : 0; polar++; } else if (a.el === 'N') { lp -= a.h ? 1.2 : .9; hbd += a.h ? 1 : 0; polar++; } else if (a.el === 'Cl' || a.el === 'F') lp += .6; else if (a.el === 'Br') lp += .85; else if (a.el === 'I') lp += 1.1; else if (a.el === 'S') lp += .1;
      var CO = function (j) { return at[j].el === 'C' && adj[j].some(function (e) { return e.o === 2 && at[e.to].el === 'O'; }); };
      if (a.el === 'O' && a.h && adj[i][0] && CO(adj[i][0].to)) { pk = (pk || []).concat(4.6); z--; } else if (a.el === 'O' && a.h && adj[i][0] && g.arom && g.arom[adj[i][0].to]) { pk = (pk || []).concat(9.9); z--; }
      if (a.el === 'N' && !ar && !adj[i].some(function (e) { return e.o !== 1 || CO(e.to); })) { var arN = adj[i].some(function (e) { return g.arom && g.arom[e.to]; }); pk = (pk || []).concat(arN ? 4.6 : 10); if (a.h) amine = 1; }
    });
    g.bonds.forEach(function (b) { if (b.o === 2) dbl++; });
    var uv = arC >= 6 ? [[arC >= 10 ? 280 : polar ? 272 : 258, arC >= 10 ? 5600 : polar ? 1400 : 220, 12], [208, 9000, 9]] : dbl ? [[polar ? 275 : 190, polar ? 18 : 9000, 16]] : null;
    var bands = []; (ir || []).forEach(function (r) { var m = String(r[0]).match(/(\d{3,4})\D+(\d{3,4})/); if (!m) return; var a = +m[1], b = +m[2], t = String(r[2] || ''), mid = (a + b) / 2, st = /strong/.test(t) ? .85 : /weak/.test(t) ? .2 : .4; if (/several/.test(t)) { bands.push([1600, .35, 9], [1495, .4, 9], [1455, .35, 9]); return; } bands.push([mid, st, /very broad/.test(t) ? 260 : /broad/.test(t) ? 110 : Math.max(12, Math.min(26, (b - a) / 6))]); });
    var x = o(id, label || g.common || g.name || g.smiles, Object.keys(g.counts).map(function (e) { return e + (g.counts[e] > 1 ? g.counts[e] : ''); }).join(''), { user: 1, lp: Math.round(lp * 100) / 100, lk: .75 * lp + .9, ri: Math.round(100 * heavy + 60 * polar + 90 * hbd + (arC ? 50 : 0)), hbd: hbd, pr: Math.max(.05, Math.min(.97, 1 / (1 + Math.exp(-(.7 * lp + .4))))), pk: pk ? pk.sort(function (a, b) { return a - b; }) : undefined, z: z, amine: amine, uv: uv, ir: bands, ms: fragments(g), smi: g.smiles });
    var t = {}; t['o:' + id] = 1; c('o:' + id, x.name, x.f, t, { org: id, M: x.M, user: 1 }); return id;
  }
  // electron-impact fragments: break each single, non-ring bond once and rank the cations by stability
  function fragments(g) {
    var at = g.atoms, adj = g.adj, wt = { C: 12, N: 14, O: 16, S: 32, F: 19, Cl: 35, Br: 79, I: 127, P: 31, Si: 28, B: 11 }, m = function (i) { return (wt[at[i].el] || 0) + (at[i].h || 0); }, M = 0; at.forEach(function (a, i) { M += m(i); });
    var pk = {}; pk[M] = 22 + (g.arom && g.arom.some(Boolean) ? 45 : 0);
    g.bonds.forEach(function (b) {
      if (b.o !== 1) return; [[b.a, b.b], [b.b, b.a]].forEach(function (p) {
        var seen = {}, st = [p[0]], sum = 0; seen[p[0]] = 1; while (st.length) { var i = st.pop(); sum += m(i); for (var e = 0; e < adj[i].length; e++) { var to = adj[i][e].to; if (i === p[0] && to === p[1]) continue; if (to === p[1]) return; if (!seen[to]) { seen[to] = 1; st.push(to); } } }
        var c0 = p[0], s = at[c0].el === 'C' ? 14 : 2; adj[c0].forEach(function (e) { if (e.to === p[1]) return; if (e.o === 2 && at[e.to].el === 'O') s += 85; else if (at[e.to].el === 'N' && e.o === 1) s += 80; else if (at[e.to].el === 'O' && e.o === 1) s += 45; else if (g.arom && g.arom[e.to]) s += 85; else if (at[e.to].el === 'C') s += 10; }); if (g.arom && g.arom[c0]) s += 15;
        pk[sum] = Math.max(pk[sum] || 0, s);
      });
    });
    var r = Object.keys(pk).map(function (k) { return [+k, pk[k]]; }), mx = Math.max.apply(null, r.map(function (q) { return q[1]; })); r = r.map(function (q) { return [q[0], Math.round(100 * q[1] / mx)]; }).filter(function (q) { return q[1] > 3 && q[0] > 12; });
    var cl = 0, br = 0; at.forEach(function (a) { if (a.el === 'Cl') cl++; if (a.el === 'Br') br++; }); if (cl || br) { var h = pk[M] / mx * 100; r.push([M + 2, Math.round(h * (cl * .32 + br * .97))]); }
    return r.sort(function (a, b) { return b[0] - a[0]; });
  }

  // ---------- containers ----------
  // {id, name, w: water cm³, t: {component: mol}, dry: {chemical id: mol}, ind: {indicator: µmol}, T: °C, q: hidden sample?}
  var nid = 1;
  function box(name) { return { id: 'c' + (nid++) + Math.random().toString(36).slice(2, 5), name: name || 'Beaker', w: 0, t: {}, dry: {}, ind: {}, T: 22, log: [] }; }
  function vol(b) { var v = b.w; for (var k in b.t) if (k.slice(0, 2) === 'o:' && O[k.slice(2)] && O[k.slice(2)].liq) v += b.t[k] * O[k.slice(2)].M / O[k.slice(2)].liq; return v; }
  function add(t, k, n) { t[k] = (t[k] || 0) + n; if (t[k] < 1e-15) delete t[k]; }
  function wet(b) { if (b.w <= 0) return; for (var id in b.dry) { var ch = CH[id], n = b.dry[id]; for (var k in ch.t) add(b.t, k, ch.t[k] * n); } b.dry = {}; }
  function state(b) {
    if (b._s && b._k === key(b)) return b._s;
    var V = vol(b) / 1000, r = { V: V, aq: b.w > 0, pH: null, solids: {}, free: {}, C: {}, cx: {} };
    if (b.w > 0) { var s = A.solve(V, b.t); r.pH = s.pH; r.free = s.free; r.C = s.C; r.solids = s.solids; r.cx = s.cx; r.h = s.h; r.oh = s.oh; }
    b._k = key(b); b._s = r; return r;
  }
  function key(b) { return b.w + '|' + JSON.stringify(b.t); }
  // carries out redox reactions, metal reactions and gas loss; returns messages
  function settle(b) {
    var msg = [], gas = {}; wet(b); if (b.w <= 0) return { msg: msg, gas: gas };
    for (var pass = 0; pass < 12; pass++) {
      var s = state(b), hit = false;
      for (var i = 0; i < A.RED.length; i++) {
        var R = A.RED[i], lim = Infinity; for (var k in R[0]) lim = Math.min(lim, (b.t[k] || 0) / R[0][k]); if (!(lim > 1e-9) || !R[2](s.pH, b.T)) continue;
        for (k in R[0]) add(b.t, k, -R[0][k] * lim); for (k in R[1]) add(b.t, k, R[1][k] * lim); if (msg.indexOf(R[3]) < 0) msg.push(R[3]); if (R[4]) { var gg = R[4].split(':'); gas[gg[0]] = (gas[gg[0]] || 0) + gg[1] * lim; } hit = true; break;
      }
      if (!hit) A.MET.some(function (m, mi) {
        var have = b.t['m:' + m[0]] || 0; if (have < 1e-9) return false;
        for (var j = A.MET.length - 1; j > mi; j--) { var q = A.MET[j], n = b.t[q[1]] || 0; if (q[0] === 'Fe' && n < 1e-9) continue; if (n > 1e-8 && s.C[q[1]] > 1e-7) { var e = Math.min(have * m[2], n * q[2]); add(b.t, 'm:' + m[0], -e / m[2]); add(b.t, m[1], e / m[2]); add(b.t, q[1], -e / q[2]); add(b.t, 'm:' + q[0], e / q[2]); msg.push(m[0] + ' displaces ' + q[0].toLowerCase().replace(/^./, function (c0) { return c0.toUpperCase(); }) + ' from solution'); return (hit = true); } }
        if ((b.t.Fe3 || 0) > 1e-8 && m[2] === 2 && s.pH < 4) { var f = Math.min(have, b.t.Fe3 / 2); add(b.t, 'm:' + m[0], -f); add(b.t, m[1], f); add(b.t, 'Fe3', -2 * f); add(b.t, 'Fe2', 2 * f); msg.push(m[0] + ' reduces Fe³⁺ to Fe²⁺'); return (hit = true); }
        if (m[3] && s.pH < 3.2 || (m[0] === 'Al' && s.pH > 13)) { // dissolve until the acid is used up
          var lo = 0, hi = have, save = b.t; for (var z = 0; z < 26; z++) { var mid = (lo + hi) / 2; b.t = Object.assign({}, save); add(b.t, 'm:' + m[0], -mid); add(b.t, m[1], mid); var ph = state(b).pH; if (m[0] === 'Al' && s.pH > 13 ? ph > 12.5 : ph < 3.4) lo = mid; else hi = mid; }
          b.t = Object.assign({}, save); if (hi > have * .999) lo = have; if (lo > 1e-9) { add(b.t, 'm:' + m[0], -lo); add(b.t, m[1], lo); gas['H₂'] = (gas['H₂'] || 0) + lo * m[2] / 2; msg.push(m[0] + ' dissolves, giving off hydrogen'); return (hit = true); }
        }
        if ((m[0] === 'Cu' || m[0] === 'Ag' || m[0] === 'Pb') && (s.C.NO3 || 0) > 2 && s.pH < 0.5) { var nn = Math.min(have, b.t.NO3 / 4); add(b.t, 'm:' + m[0], -nn); add(b.t, m[1], nn); add(b.t, 'NO3', -nn * m[2]); gas['NO₂'] = (gas['NO₂'] || 0) + nn * m[2]; msg.push(m[0] + ' dissolves in the nitric acid, giving brown NO₂ gas'); return (hit = true); }
        return false;
      });
      if (!hit) break;
    }
    var st = state(b);
    if (b.t.CO3 && st.pH < 8) { var co2 = st.free.CO3 * st.h * st.h * Math.pow(10, 16.68), sat = b.T >= 90 ? 1e-5 : .033; if (co2 > sat) { for (var q2 = 0; q2 < 30 && b.t.CO3; q2++) { st = state(b); co2 = st.free.CO3 * st.h * st.h * Math.pow(10, 16.68); if (co2 <= sat * 1.02) break; var out = Math.min(b.t.CO3, (co2 - sat) * st.V); if (out < 1e-9) break; add(b.t, 'CO3', -out); gas['CO₂'] = (gas['CO₂'] || 0) + out; } if (gas['CO₂']) msg.push('Fizzing: carbon dioxide is given off'); } }
    if (b.t.NH3 && b.T >= 60 && st.pH > 9.3) { var am = b.t.NH3 * .8; add(b.t, 'NH3', -am); gas['NH₃'] = am; msg.push('Warm alkaline solution: ammonia gas, which turns damp red litmus blue'); }
    if (gas['Cl₂']) { var lost = Math.max(0, (b.t.Cl2 || 0) - .06 * st.V); if (lost) add(b.t, 'Cl2', -lost); msg.push('Danger: chlorine gas'); }
    return { msg: msg, gas: gas };
  }
  function addChem(b, id, mol) { if (b.w > 0) { var ch = CH[id]; for (var k in ch.t) add(b.t, k, ch.t[k] * mol); } else if (CH[id].liq || (CH[id].sol && id !== 'H2O2')) { for (var k2 in CH[id].t) add(b.t, k2, CH[id].t[k2] * mol); } else b.dry[id] = (b.dry[id] || 0) + mol; }
  function nOH(b) { if (b.w <= 0) return [0, 0]; var s = state(b); return [s.h * s.V, s.oh * s.V]; }
  function heat(b, h0, oh0) { // warming from neutralisation, 57 kJ per mole of water formed
    if (b.w <= 0) return 0; var a = nOH(b), n = Math.max(h0 - a[0], oh0 - a[1], 0); if (Math.min(h0, oh0) <= 0) n = Math.min(n, Math.max(h0, oh0)); return 57000 * n / (vol(b) * 4.18);
  }
  function pour(from, to, ml) { // moves ml of the liquid (solids go with it, as a stirred suspension)
    var V = vol(from), T1 = from.T; if (V <= 0) { if (from.q) to.q = from.q; for (var id in from.dry) { if (to.w > 0) addChem(to, id, from.dry[id]); else to.dry[id] = (to.dry[id] || 0) + from.dry[id]; } from.dry = {}; return settle(to); }
    if (from.q) to.q = from.q; ml = Math.min(ml, V); var f = ml / V, V2 = vol(to), a = nOH(from), c0 = nOH(to);
    to.w += from.w * f; from.w -= from.w * f; if (from.w < 1e-9) from.w = 0;
    for (var k in from.t) { var n = from.t[k] * f; add(to.t, k, n); add(from.t, k, -n); } for (k in from.ind) { var q = from.ind[k] * f; to.ind[k] = (to.ind[k] || 0) + q; from.ind[k] -= q; }
    to.T = (to.T * V2 + T1 * ml) / (V2 + ml); wet(to); var r = settle(to); to.T += heat(to, a[0] * f + c0[0], a[1] * f + c0[1]); return r;
  }
  function filter(b) { // returns the residue as a dry solid
    var s = state(b), r = Object.assign(box('Residue'), { q: b.q }), any = false; for (var f in s.solids) { r.dry[f] = (r.dry[f] || 0) + s.solids[f]; var p = CH[f].t; for (var k in p) add(b.t, k, -p[k] * s.solids[f]); any = true; }
    for (var k2 in b.t) if (k2.slice(0, 2) === 'm:' || k2.slice(0, 2) === 'x:') { r.dry[k2.slice(0, 2) === 'm:' ? k2.slice(2) : k2] = b.t[k2]; delete b.t[k2]; any = true; }
    undissolved(b).forEach(function (u) { if (!O[u[0]].liq) { r.dry['o:' + u[0]] = u[1]; add(b.t, 'o:' + u[0], -u[1]); any = true; } });
    return any ? r : null;
  }
  function undissolved(b) { var V = b.w / 1000, out = []; if (V <= 0) return out; for (var k in b.t) if (k.slice(0, 2) === 'o:') { var x = O[k.slice(2)], sw = x.sw != null ? x.sw : x.lp > 2.5 ? 100 * Math.pow(10, -.9 * x.lp) : x.lp > 1 ? 30 * Math.pow(10, 1 - x.lp) : 1e4, org = 0; for (var j in b.t) if (j.slice(0, 2) === 'o:' && O[j.slice(2)].liq && O[j.slice(2)].lp < .5) org += b.t[j] * O[j.slice(2)].M; if (org > 400 * V) sw = 1e4; if (x.pk) { var s = state(b); if (s.free[k] != null) { var ionised = x.z < 0 ? 1 + Math.pow(10, s.pH - x.pk[0]) : 1 + Math.pow(10, x.pk[x.pk.length - 1] - s.pH); sw *= ionised; } } var g = b.t[k] * x.M / V; if (g > sw) out.push([k.slice(2), (g - sw) * V / x.M]); } return out; }
  function evaporate(b) { // to dryness: pairs ions into salts, volatile things leave
    var s = state(b), d = {}, t = {}, k; for (k in s.solids) d[k] = s.solids[k]; for (k in s.C) t[k] = s.C[k] * s.V; ['Cl2', 'Br2', 'H2O2', 'I2'].forEach(function (x) { delete t[x]; }); if (s.pH < 7) delete t.CO3; if (t.CO3 && s.pH < 9 && t.Na) { /* hydrogencarbonate */ }
    for (k in b.t) { if (k.slice(0, 2) === 'm:') d[k.slice(2)] = b.t[k]; else if (k.slice(0, 2) === 'x:') d[k] = b.t[k]; else if (k.slice(0, 2) === 'o:') { delete t[k]; if (!O[k.slice(2)].liq) d[k] = b.t[k]; } }
    var cand = LIST.filter(function (c1) { return !c1.org && !c1.mat && !c1.sol && Object.keys(c1.t).every(function (q) { return t[q] > 1e-9; }) && Object.keys(c1.t).length > 1; }).sort(function (a, c2) { return (/\./.test(c2.id) ? 1 : 0) - (/\./.test(a.id) ? 1 : 0); });
    cand.forEach(function (c3) { var n = Infinity; for (var q in c3.t) n = Math.min(n, t[q] / c3.t[q]); if (n > 1e-9 && isFinite(n)) { d[c3.id] = (d[c3.id] || 0) + n; for (q in c3.t) t[q] -= n * c3.t[q]; } });
    if (t.Na > 1e-9 && s.pH > 9) d.NaOH = (d.NaOH || 0) + t.Na; if (t.K > 1e-9 && s.pH > 9) d.KOH = (d.KOH || 0) + t.K;
    b.w = 0; b.t = {}; b.ind = {}; b.dry = d; b._s = null;
  }
  // ---------- what an instrument sees ----------
  function comps(b) { var t = Object.assign({}, b.t); for (var id in b.dry) for (var k in CH[id].t) add(t, k, CH[id].t[k] * b.dry[id]); return t; }
  function orgs(b) { var t = comps(b), r = []; for (var k in t) { if (k.slice(0, 2) === 'o:') r.push([O[k.slice(2)], t[k]]); else if (LINK[k]) r.push([O[LINK[k]], t[k]]); } return r; }
  function elements(b, dissolvedOnly) { // mol of each element (not H, C, O unless in the formula of a solid)
    var e = {}, t = comps(b), s = dissolvedOnly && b.w > 0 ? state(b) : null; for (var k in t) { var n = s && s.C[k] != null ? s.C[k] * s.V : t[k]; if (k.slice(0, 2) === 'm:') { if (!dissolvedOnly) e[k.slice(2)] = (e[k.slice(2)] || 0) + n; } else if (k.slice(0, 2) === 'x:') { if (!dissolvedOnly) { var q = A.parse(MAT[k.slice(2)].f); for (var z in q) e[z] = (e[z] || 0) + q[z] * n; } } else if (k.slice(0, 2) === 'o:') { var oe = O[k.slice(2)].el; for (z in oe) if ('CHON'.indexOf(z) < 0) e[z] = (e[z] || 0) + oe[z] * n; } else if (COMP[k]) for (z in COMP[k].el) e[z] = (e[z] || 0) + COMP[k].el[z] * n; } return e;
  }
  function massOf(b) { var m = b.w; for (var k in b.t) { if (k.slice(0, 2) === 'o:') m += b.t[k] * O[k.slice(2)].M; else if (k.slice(0, 2) === 'm:') m += b.t[k] * (A.W[k.slice(2)] || 0); else if (k.slice(0, 2) === 'x:') m += b.t[k] * CH[k].M; else if (b.w > 0) m += b.t[k] * (A.mass(COMP[k].el) + (/O/.test(k) ? 48 : 0)); } for (var id in b.dry) m += b.dry[id] * CH[id].M; return m; }
  function absorb(b) { // returns A(λ) per cm
    if (!(vol(b) > 0)) return null; var s = state(b), V = s.V, L = [], v = function (c0, bd) { if (c0 > 1e-12 && bd) L.push([c0, bd]); }, f = s.free, un = {}; undissolved(b).forEach(function (u) { un[u[0]] = u[1]; });
    if (b.w > 0) {
      ['Cu', 'Ni', 'Co', 'Fe3', 'Fe2', 'Cr3', 'Mn', 'MnO4', 'FeCN3', 'FeCN4', 'NO3', 'NO2', 'SCN', 'I', 'Br', 'S2O3', 'H2O2', 'ClO', 'Sal', 'Bz', 'Asc', 'Phen', 'Ox', 'Ac', 'DMG', 'Br2', 'Cl2'].forEach(function (k) { if (s.C[k]) v(k === 'Fe3' ? s.C[k] - ['Fe3.SCN', 'Fe3.Sal', 'Fe3.EDTA', 'Fe3.F', 'Fe3.F2'].reduce(function (q, c0) { return q + (s.cx[c0] || 0); }, 0) : ['Cu', 'Ni', 'Co', 'Fe2', 'Cr3', 'Mn'].indexOf(k) >= 0 ? f[k] : s.C[k], A.UV[k]); });
      for (var c1 in s.cx) { var kb = c1.replace('.', '_'); v(s.cx[c1], A.UV[kb] || A.UV[kb.replace(/\d$/, '')]); }
      if (s.C.CrO4) { var ac = s.h / (s.h + Math.pow(10, -6.5)); v(s.C.CrO4 * (1 - ac), A.UV.CrO4y); v(s.C.CrO4 * ac, A.UV.CrO4o); }
      if (s.C.I2) { var tri = Math.min(1, (s.C.I || 0) * 710 / (1 + (s.C.I || 0) * 710)); if (b.ind.starch || s.C.Starch) v(Math.min(s.C.I2, 2e-3), A.UV.I2st); else { v(s.C.I2 * tri, A.UV.I3); v(s.C.I2 * (1 - tri), A.UV.I2w); } }
      for (var i in b.ind) { var I = A.IND[i], ci = b.ind[i] * 1e-6 / V; if (!(ci > 0)) continue; if (I.ebt) { var kM = f.Mg ? Math.pow(10, 5.6) * f.Mg : 0, kC = f.Ca ? Math.pow(10, 4) * f.Ca : 0, kZ = f.Zn ? 1e10 * f.Zn : 0, fr = (kM + kC + kZ) / (1 + kM + kC + kZ); if (s.pH < 6.3) fr = 1; v(ci * fr, [[520, 26000, 46], [470, 9000, 40]]); v(ci * (1 - fr), [[640, 28000, 75], [585, 9000, 30]]); } else if (I.mix) for (var j in I.mix) forms(A.IND[j], ci * I.mix[j]); else if (I.f) forms(I, ci); }
    }
    function forms(I2, c2) { var d = 1, tms = [1], q = 1; I2.pk.forEach(function (p) { q *= Math.pow(10, s.pH - p); tms.push(q); d += q; }); I2.f.forEach(function (bd, z) { v(c2 * tms[z] / d, bd); }); }
    orgs(b).forEach(function (x) { if (x[0].comp) return; var n = x[1] - (un[x[0].id] || 0); v(n / V, x[0].uv); });
    var fn = function (l) { var a = 0; for (var i2 = 0; i2 < L.length; i2++) a += L[i2][0] * A.bands(L[i2][1], l); return a; }; fn.n = L.length; return fn;
  }
  function look(b) { // colour, cloudiness and a plain-English description
    var s = state(b), r = { solids: [], text: '' }, V = vol(b);
    if (V <= 0) { var ids = Object.keys(b.dry); if (!ids.length) return { empty: true, rgb: [255, 255, 255], text: 'empty', solids: [] }; var mx = ids.sort(function (p, q) { return b.dry[q] * CH[q].M - b.dry[p] * CH[p].M; })[0], cl = CH[mx].col || '#f5f5f5'; return { dry: true, rgb: A.unhex(cl), text: (b.q ? 'a ' + solidCol(cl) + ' solid' : ids.map(function (i) { return CH[i].name; }).join(' + ')), solids: ids }; }
    var a = absorb(b), rgb = a ? A.rgbOf(function (l) { return Math.pow(10, -3 * a(l)); }) : [255, 255, 255]; r.rgb = rgb; r.col = A.colName(rgb);
    var sm = 0, mix = [0, 0, 0]; for (var f in s.solids) { var g = s.solids[f] * CH[f].M / V * 1000; if (g > .01) { r.solids.push(f); var u = A.unhex(CH[f].col || '#fafafa'); sm += g; for (var i = 0; i < 3; i++) mix[i] += u[i] * g; } } for (var k in b.t) if ((k.slice(0, 2) === 'm:' || k.slice(0, 2) === 'x:') && b.t[k] > 1e-7) { r.solids.push(k.slice(0, 2) === 'm:' ? k.slice(2) : k); if (k === 'm:S') { sm += 3; mix[0] += 750; mix[1] += 720; mix[2] += 480; } } undissolved(b).forEach(function (u0) { r.solids.push('o:' + u0[0]); if (!O[u0[0]].liq) { var gg = u0[1] * O[u0[0]].M / V * 1000; sm += gg; for (var i = 0; i < 3; i++) mix[i] += 250 * gg; } });
    r.cloud = 1 - Math.exp(-sm / 1.2); r.pcol = sm ? mix.map(function (x) { return Math.round(x / sm); }) : null; r.shown = r.pcol ? rgb.map(function (c0, i) { return Math.round(c0 * (1 - r.cloud) + r.pcol[i] * r.cloud); }) : rgb;
    r.text = r.col === 'colourless' ? (Object.keys(b.t).length ? 'a colourless ' + (b.w > 0 ? 'solution' : 'liquid') : 'pure water') : (/^[aeiou]/.test(r.col) ? 'an ' : 'a ') + r.col + (b.w > 0 ? ' solution' : ' liquid'); if (r.solids.length) r.text += ' with ' + (b.q ? 'a ' + (r.pcol ? solidCol(A.hex(r.pcol)) + ' ' : '') + 'solid' : r.solids.map(function (i) { return CH[i].liq ? 'a layer of ' + CH[i].name.toLowerCase() : 'solid ' + CH[i].name.replace(/^./, function (c0) { return c0.toLowerCase(); }); }).join(', ')); return r;
  }
  function solidCol(h) { var n = A.colName(A.unhex(h)); return n === 'colourless' ? 'white' : n; }
  function mk(name, w, list, x) { var b = box(name); b.w = w; list.forEach(function (l) { addChem(b, l[0], l[1]); }); Object.assign(b, x || {}); settle(b); return b; }
  function clone(b) { var n = JSON.parse(JSON.stringify(b, function (k, v) { return k[0] === '_' ? undefined : v; })); n.id = 'c' + (nid++) + Math.random().toString(36).slice(2, 5); return n; }

  Object.assign(A, { O: O, CH: CH, LIST: LIST, MAT: MAT, LINK: LINK, custom: custom, fragments: fragments, box: box, vol: vol, state: state, settle: settle, addChem: addChem, pour: pour, filter: filter, evaporate: evaporate, comps: comps, orgs: orgs, elements: elements, massOf: massOf, absorb: absorb, look: look, undissolved: undissolved, mk: mk, clone: clone, solidCol: solidCol });
  if (typeof module !== 'undefined') module.exports = A;
})(typeof window !== 'undefined' ? window : globalThis);
