import React, { useState } from 'react';
import { Calculator, FileText, Copy, Check } from 'lucide-react';

// 백분위 규준 데이터
const percentileNorms = {
  '2-6to8': { receptive: {10:10,20:13,30:14,40:16,50:17,60:18,70:19,80:22,90:24,100:30}, expressive: {10:7,20:10,30:13,40:16,50:18,60:20,70:22,80:25,90:30,100:41} },
  '2-9to11': { receptive: {10:12,20:14,30:17,40:17,50:19,60:21,70:22,80:25,90:27,100:33}, expressive: {10:9,20:16,30:19,40:21,50:22,60:23,70:25,80:32,90:34,100:42} },
  '3-0to5': { receptive: {10:18,20:22,30:24,40:27,50:29,60:30,70:33,80:36,90:39,100:56}, expressive: {10:18,20:24,30:28,40:31,50:34,60:36,70:39,80:43,90:48,100:57} },
  '3-6to11': { receptive: {10:19,20:24,30:27,40:30,50:34,60:36,70:38,80:41,90:44,100:53}, expressive: {10:26,20:33,30:36,40:39,50:42,60:45,70:48,80:51,90:53,100:59} },
  '4-0to5': { receptive: {10:29,20:34,30:38,40:41,50:44,60:47,70:49,80:51,90:55,100:62}, expressive: {10:36,20:42,30:45,40:48,50:50,60:53,70:55,80:57,90:61,100:73} },
  '4-6to11': { receptive: {10:32,20:38,30:42,40:45,50:47,60:51,70:54,80:57,90:59,100:64}, expressive: {10:43,20:48,30:52,40:55,50:57,60:58,70:61,80:63,90:66,100:75} },
  '5-0to5': { receptive: {10:44,20:49,30:51,40:54,50:57,60:59,70:61,80:63,90:67,100:74}, expressive: {10:50,20:56,30:59,40:62,50:64,60:66,70:67,80:70,90:73,100:82} },
  '5-6to11': { receptive: {10:50,20:55,30:57,40:59,50:61,60:63,70:64,80:66,90:69,100:78}, expressive: {10:56,20:62,30:64,40:66,50:68,60:69,70:72,80:74,90:76,100:84} },
  '6-0to5': { receptive: {10:60,20:64,30:66,40:69,50:70,60:72,70:74,80:77,90:79,100:97}, expressive: {10:65,20:68,30:71,40:73,50:75,60:77,70:78,80:81,90:83,100:91} },
  '6-6to11': { receptive: {10:61,20:64,30:68,40:70,50:71,60:74,70:76,80:78,90:82,100:97}, expressive: {10:64,20:70,30:73,40:76,50:78,60:79,70:81,80:83,90:86,100:90} },
  '7-0to5': { receptive: {10:74,20:77,30:81,40:83,50:85,60:87,70:88,80:90,90:95,100:100}, expressive: {10:74,20:77,30:82,40:84,50:86,60:88,70:91,80:93,90:96,100:101} },
  '7-6to11': { receptive: {10:75,20:80,30:82,40:84,50:87,60:88,70:90,80:94,90:100,100:111}, expressive: {10:73,20:76,30:81,40:83,50:85,60:88,70:91,80:93,90:98,100:105} },
  '8-0to5': { receptive: {10:79,20:84,30:86,40:88,50:91,60:93,70:95,80:99,90:104,100:112}, expressive: {10:77,20:82,30:84,40:88,50:90,60:92,70:94,80:96,90:99,100:106} },
  '8-6to11': { receptive: {10:80,20:84,30:86,40:89,50:92,60:95,70:99,80:103,90:105,100:111}, expressive: {10:78,20:82,30:87,40:90,50:93,60:94,70:97,80:99,90:101,100:106} },
  '9-0to5': { receptive: {10:94,20:98,30:102,40:104,50:107,60:110,70:113,80:117,90:120,100:126}, expressive: {10:94,20:99,30:102,40:104,50:106,60:108,70:111,80:114,90:116,100:123} },
  '9-6to11': { receptive: {10:97,20:101,30:105,40:107,50:111,60:113,70:115,80:118,90:122,100:127}, expressive: {10:94,20:99,30:103,40:106,50:109,60:111,70:115,80:116,90:122,100:127} },
  '10': { receptive: {10:102,20:105,30:109,40:112,50:114,60:116,70:118,80:120,90:123,100:129}, expressive: {10:99,20:104,30:108,40:110,50:112,60:114,70:116,80:119,90:121,100:127} },
  '11': { receptive: {10:119,20:123,30:126,40:128,50:131,60:133,70:135,80:137,90:142,100:152}, expressive: {10:116,20:122,30:126,40:130,50:133,60:136,70:137,80:140,90:145,100:160} },
  '12': { receptive: {10:123,20:127,30:129,40:132,50:135,60:137,70:139,80:141,90:145,100:150}, expressive: {10:121,20:127,30:132,40:135,50:138,60:141,70:144,80:147,90:151,100:161} },
  '13': { receptive: {10:136,20:140,30:143,40:146,50:149,60:152,70:154,80:157,90:161,100:173}, expressive: {10:133,20:139,30:143,40:147,50:151,60:154,70:158,80:162,90:166,100:177} },
  '14': { receptive: {10:137,20:142,30:146,40:149,50:151,60:154,70:156,80:159,90:165,100:171}, expressive: {10:133,20:141,30:145,40:151,50:153,60:158,70:160,80:165,90:171,100:181} },
  '15': { receptive: {10:142,20:147,30:149,40:152,50:154,60:158,70:160,80:163,90:166,100:172}, expressive: {10:142,20:149,30:153,40:156,50:158,60:160,70:162,80:166,90:171,100:181} },
  '16+': { receptive: {10:151,20:155,30:159,40:161,50:163,60:165,70:167,80:169,90:171,100:175}, expressive: {10:150,20:154,30:157,40:160,50:162,60:164,70:167,80:170,90:174,100:176} }
};

// 표준점수 규준 (평균, 표준편차, -1SD, -2SD)
const standardScoreNorms = {
  '2-6to8': { 
    receptive: { mean: 16.95, sd: 5.24, minus1sd: 11.71, minus2sd: 6.47 },
    expressive: { mean: 18.14, sd: 8.37, minus1sd: 9.76, minus2sd: 1.39 }
  },
  '2-9to11': {
    receptive: { mean: 19.13, sd: 6.18, minus1sd: 12.95, minus2sd: 6.77 },
    expressive: { mean: 22.17, sd: 9.18, minus1sd: 12.99, minus2sd: 3.81 }
  },
  '3-0to5': {
    receptive: { mean: 28.45, sd: 8.65, minus1sd: 19.80, minus2sd: 11.14 },
    expressive: { mean: 33.31, sd: 10.78, minus1sd: 22.53, minus2sd: 11.75 }
  },
  '3-6to11': {
    receptive: { mean: 32.25, sd: 9.72, minus1sd: 22.54, minus2sd: 12.82 },
    expressive: { mean: 40.81, sd: 10.46, minus1sd: 30.34, minus2sd: 19.88 }
  },
  '4-0to5': {
    receptive: { mean: 42.35, sd: 11.23, minus1sd: 31.12, minus2sd: 19.89 },
    expressive: { mean: 49.36, sd: 9.54, minus1sd: 39.81, minus2sd: 30.27 }
  },
  '4-6to11': {
    receptive: { mean: 46.44, sd: 11.57, minus1sd: 34.87, minus2sd: 23.30 },
    expressive: { mean: 55.40, sd: 9.07, minus1sd: 46.32, minus2sd: 37.25 }
  },
  '5-0to5': {
    receptive: { mean: 56.25, sd: 8.96, minus1sd: 47.30, minus2sd: 38.34 },
    expressive: { mean: 62.72, sd: 8.55, minus1sd: 54.17, minus2sd: 45.61 }
  },
  '5-6to11': {
    receptive: { mean: 60.11, sd: 8.43, minus1sd: 51.68, minus2sd: 43.25 },
    expressive: { mean: 66.89, sd: 7.73, minus1sd: 59.16, minus2sd: 51.43 }
  },
  '6-0to5': {
    receptive: { mean: 70.13, sd: 8.08, minus1sd: 62.04, minus2sd: 53.96 },
    expressive: { mean: 74.18, sd: 7.19, minus1sd: 66.99, minus2sd: 59.81 }
  },
  '6-6to11': {
    receptive: { mean: 71.71, sd: 8.82, minus1sd: 62.90, minus2sd: 54.08 },
    expressive: { mean: 75.94, sd: 7.88, minus1sd: 68.06, minus2sd: 60.18 }
  },
  '7-0to5': {
    receptive: { mean: 83.36, sd: 7.44, minus1sd: 76.53, minus2sd: 69.09 },
    expressive: { mean: 85.77, sd: 8.71, minus1sd: 77.06, minus2sd: 68.35 }
  },
  '7-6to11': {
    receptive: { mean: 86.47, sd: 9.14, minus1sd: 77.33, minus2sd: 68.19 },
    expressive: { mean: 85.63, sd: 9.15, minus1sd: 76.48, minus2sd: 67.32 }
  },
  '8-0to5': {
    receptive: { mean: 90.34, sd: 9.21, minus1sd: 81.14, minus2sd: 71.93 },
    expressive: { mean: 89.27, sd: 8.20, minus1sd: 81.07, minus2sd: 72.86 }
  },
  '8-6to11': {
    receptive: { mean: 91.77, sd: 9.87, minus1sd: 81.91, minus2sd: 72.04 },
    expressive: { mean: 91.23, sd: 8.93, minus1sd: 82.31, minus2sd: 73.38 }
  },
  '9-0to5': {
    receptive: { mean: 106.60, sd: 9.94, minus1sd: 96.66, minus2sd: 86.73 },
    expressive: { mean: 105.69, sd: 9.00, minus1sd: 96.69, minus2sd: 87.68 }
  },
  '9-6to11': {
    receptive: { mean: 109.34, sd: 9.12, minus1sd: 100.22, minus2sd: 91.11 },
    expressive: { mean: 108.15, sd: 10.00, minus1sd: 98.15, minus2sd: 88.16 }
  },
  '10': {
    receptive: { mean: 112.84, sd: 8.33, minus1sd: 104.51, minus2sd: 96.18 },
    expressive: { mean: 111.29, sd: 8.26, minus1sd: 103.03, minus2sd: 94.77 }
  },
  '11': {
    receptive: { mean: 129.93, sd: 8.49, minus1sd: 121.44, minus2sd: 112.95 },
    expressive: { mean: 131.90, sd: 11.67, minus1sd: 120.23, minus2sd: 108.56 }
  },
  '12': {
    receptive: { mean: 133.98, sd: 7.90, minus1sd: 126.08, minus2sd: 118.18 },
    expressive: { mean: 137.49, sd: 10.98, minus1sd: 126.51, minus2sd: 115.53 }
  },
  '13': {
    receptive: { mean: 148.38, sd: 10.19, minus1sd: 138.19, minus2sd: 128.01 },
    expressive: { mean: 149.70, sd: 12.86, minus1sd: 136.85, minus2sd: 123.99 }
  },
  '14': {
    receptive: { mean: 150.96, sd: 10.28, minus1sd: 140.68, minus2sd: 130.39 },
    expressive: { mean: 152.61, sd: 13.88, minus1sd: 138.73, minus2sd: 124.85 }
  },
  '15': {
    receptive: { mean: 154.24, sd: 9.92, minus1sd: 144.31, minus2sd: 134.39 },
    expressive: { mean: 156.96, sd: 11.42, minus1sd: 145.54, minus2sd: 134.12 }
  },
  '16+': {
    receptive: { mean: 162.09, sd: 7.74, minus1sd: 154.36, minus2sd: 146.62 },
    expressive: { mean: 161.28, sd: 9.08, minus1sd: 152.20, minus2sd: 143.12 }
  }
};

// 등가연령 규준 데이터
const ageEquivalentData = {
  receptive: {
    7:'30개월 미만, 2세 6개월 미만',8:'30개월 미만, 2세 6개월 미만',9:'30개월 미만, 2세 6개월 미만',10:'30개월 미만, 2세 6개월 미만',11:'30개월 미만, 2세 6개월 미만',12:'30개월 미만, 2세 6개월 미만',
    13:'30개월 미만, 2세 6개월 미만',14:'30개월 미만, 2세 6개월 미만',15:'30개월 미만, 2세 6개월 미만',16:'30개월 미만, 2세 6개월 미만',17:'30개월 미만, 2세 6개월 미만',18:'30개월 미만, 2세 6개월 미만',
    19:'30개월 미만, 2세 6개월 미만',20:'30개월 미만, 2세 6개월 미만',21:'30개월 미만, 2세 6개월 미만',22:'30개월 미만, 2세 6개월 미만',23:'30개월 미만, 2세 6개월 미만',24:'30개월 미만, 2세 6개월 미만',
    25:'30개월 미만, 2세 6개월 미만',26:'30개월 미만, 2세 6개월 미만',27:'30개월 미만, 2세 6개월 미만',28:'30개월 미만, 2세 6개월 미만',29:'30(2;6-2;8)',30:'31(2;6-2;8)',31:'32(2;6-2;8)',32:'34(2;9-2;11)',33:'35(2;9-2;11)',
    34:'36(3;0-3;5)',35:'38(3;0-3;5)',36:'39(3;0-3;5)',37:'40(3;0-3;5)',38:'42(3;6-3;11)',39:'43(3;6-3;11)',40:'44(3;6-3;11)',41:'46(3;6-3;11)',42:'47(3;6-3;11)',43:'48(4;0-4;5)',44:'50(4;0-4;5)',45:'51(4;0-4;5)',46:'52(4;0-4;5)',47:'54(4;6-4;11)',48:'55(4;6-4;11)',49:'56(4;6-4;11)',
    50:'58(4;6-4;11)',51:'59(4;6-4;11)',52:'60(5;0-5;5)',53:'62(5;0-5;5)',54:'63(5;0-5;5)',55:'64(5;0-5;5)',56:'66(5;6-5;11)',57:'67(5;6-5;11)',58:'68(5;6-5;11)',59:'70(5;6-5;11)',60:'71(5;6-5;11)',61:'72(6;0-6;5)',62:'74(6;0-6;5)',63:'75(6;0-6;5)',64:'76(6;0-6;5)',65:'77(6;0-6;5)',
    66:'79(6;6-6;11)',67:'80(6;6-6;11)',68:'81(6;6-6;11)',69:'83(6;6-6;11)',70:'84(7;0-7;5)',71:'85(7;0-7;5)',72:'87(7;0-7;5)',73:'88(7;0-7;5)',74:'89(7;0-7;5)',75:'91(7;6-7;11)',76:'92(7;6-7;11)',77:'93(7;6-7;11)',78:'95(7;6-7;11)',79:'96(8;0-8;5)',80:'97(8;0-8;5)',81:'99(8;0-8;5)',
    82:'100(8;0-8;5)',83:'101(8;0-8;5)',84:'103(8;6-8;11)',85:'104(8;6-8;11)',86:'105(8;6-8;11)',87:'107(8;6-8;11)',88:'108(9;0-9;5)',89:'109(9;0-9;5)',90:'111(9;0-9;5)',91:'112(9;0-9;5)',92:'113(9;0-9;5)',93:'115(9;6-9;11)',94:'116(9;6-9;11)',95:'117(9;6-9;11)',96:'118(9;6-9;11)',
    97:'120(10;0)',98:'121(10;0)',99:'122(10;0)',100:'124(10;0)',101:'125(10;0)',102:'126(10;0)',103:'128(10;0)',104:'129(10;0)',105:'130(10;0)',106:'132(11;0)',107:'133(11;0)',108:'134(11;0)',109:'136(11;0)',110:'137(11;0)',111:'138(11;0)',112:'140(11;0)',113:'141(11;0)',114:'142(11;0)',
    115:'144(12;0)',116:'145(12;0)',117:'146(12;0)',118:'148(12;0)',119:'149(12;0)',120:'150(12;0)',121:'152(12;0)',122:'153(12;0)',123:'154(12;0)',124:'156(13;0)',125:'157(13;0)',126:'158(13;0)',127:'160(13;0)',128:'161(13;0)',129:'162(13;0)',130:'163(13;0)',131:'165(13;0)',132:'166(13;0)',
    133:'167(13;0)',134:'169(14;0)',135:'170(14;0)',136:'171(14;0)',137:'173(14;0)',138:'174(14;0)',139:'175(14;0)',140:'177(14;0)',141:'178(14;0)',142:'179(14;0)',143:'181(15;0)',144:'182(15;0)',145:'183(15;0)',146:'185(15;0)',147:'186(15;0)',148:'187(15;0)',149:'189(15;0)',150:'190(15;0)',
    151:'191(15;0)',152:'193(16+)',153:'193+(16+)',154:'193+(16+)',155:'193+(16+)',156:'193+(16+)',157:'193+(16+)',158:'193+(16+)',159:'193+(16+)',160:'193+(16+)',161:'193+(16+)',162:'193+(16+)',163:'193+(16+)',164:'193+(16+)',165:'193+(16+)',166:'193+(16+)',167:'193+(16+)',168:'193+(16+)',
    169:'193+(16+)',170:'193+(16+)',171:'193+(16+)',172:'193+(16+)',173:'193+(16+)',174:'193+(16+)',175:'193+(16+)'
  },
  expressive: {
    7:'30개월 미만, 2세 6개월 미만',8:'30개월 미만, 2세 6개월 미만',9:'30개월 미만, 2세 6개월 미만',10:'30개월 미만, 2세 6개월 미만',11:'30개월 미만, 2세 6개월 미만',12:'30개월 미만, 2세 6개월 미만',
    13:'30개월 미만, 2세 6개월 미만',14:'30개월 미만, 2세 6개월 미만',15:'30개월 미만, 2세 6개월 미만',16:'30개월 미만, 2세 6개월 미만',17:'30개월 미만, 2세 6개월 미만',18:'30개월 미만, 2세 6개월 미만',
    19:'30개월 미만, 2세 6개월 미만',20:'30개월 미만, 2세 6개월 미만',21:'30개월 미만, 2세 6개월 미만',22:'30개월 미만, 2세 6개월 미만',23:'30개월 미만, 2세 6개월 미만',24:'30개월 미만, 2세 6개월 미만',
    25:'30개월 미만, 2세 6개월 미만',26:'30개월 미만, 2세 6개월 미만',27:'30개월 미만, 2세 6개월 미만',28:'30개월 미만, 2세 6개월 미만',29:'30개월 미만, 2세 6개월 미만',30:'30개월 미만, 2세 6개월 미만',
    31:'30개월 미만, 2세 6개월 미만',32:'30개월 미만, 2세 6개월 미만',33:'30개월 미만, 2세 6개월 미만',34:'30(2;6-2;8)',35:'31(2;6-2;8)',36:'33(2;9-2;11)',37:'34(2;9-2;11)',38:'35(2;9-2;11)',
    39:'37(3;0-3;5)',40:'38(3;0-3;5)',41:'39(3;0-3;5)',42:'41(3;0-3;5)',43:'42(3;6-3;11)',44:'43(3;6-3;11)',45:'45(3;6-3;11)',46:'46(3;6-3;11)',47:'48(4;0-4;5)',48:'49(4;0-4;5)',49:'50(4;0-4;5)',
    50:'52(4;0-4;5)',51:'53(4;0-4;5)',52:'54(4;6-4;11)',53:'56(4;6-4;11)',54:'57(4;6-4;11)',55:'58(4;6-4;11)',56:'60(5;0-5;5)',57:'61(5;0-5;5)',58:'63(5;0-5;5)',59:'64(5;0-5;5)',60:'65(5;0-5;5)',
    61:'67(5;6-5;11)',62:'68(5;6-5;11)',63:'69(5;6-5;11)',64:'71(5;6-5;11)',65:'72(6;0-6;5)',66:'74(6;0-6;5)',67:'75(6;0-6;5)',68:'76(6;0-6;5)',69:'78(6;6-6;11)',70:'79(6;6-6;11)',71:'80(6;6-6;11)',
    72:'82(6;6-6;11)',73:'83(6;6-6;11)',74:'84(7;0-7;5)',75:'86(7;0-7;5)',76:'87(7;0-7;5)',77:'89(7;0-7;5)',78:'90(7;6-7;11)',79:'91(7;6-7;11)',80:'93(7;6-7;11)',81:'94(7;6-7;11)',82:'95(7;6-7;11)',
    83:'97(8;0-8;5)',84:'98(8;0-8;5)',85:'99(8;0-8;5)',86:'101(8;0-8;5)',87:'102(8;6-8;11)',88:'104(8;6-8;11)',89:'105(8;6-8;11)',90:'106(8;6-8;11)',91:'108(9;0-9;5)',92:'109(9;0-9;5)',93:'110(9;0-9;5)',
    94:'112(9;0-9;5)',95:'113(9;0-9;5)',96:'114(9;6-9;11)',97:'116(9;6-9;11)',98:'117(9;6-9;11)',99:'119(9;6-9;11)',100:'120(10;0)',101:'121(10;0)',102:'123(10;0)',103:'124(10;0)',104:'125(10;0)',
    105:'127(10;0)',106:'128(10;0)',107:'130(10;0)',108:'131(10;0)',109:'132(11;0)',110:'134(11;0)',111:'135(11;0)',112:'136(11;0)',113:'138(11;0)',114:'139(11;0)',115:'140(11;0)',116:'142(11;0)',117:'143(11;0)',
    118:'145(12;0)',119:'146(12;0)',120:'147(12;0)',121:'149(12;0)',122:'150(12;0)',123:'151(12;0)',124:'153(12;0)',125:'154(12;0)',126:'155(12;0)',127:'157(13;0)',128:'158(13;0)',129:'160(13;0)',130:'161(13;0)',
    131:'162(13;0)',132:'164(13;0)',133:'165(13;0)',134:'166(13;0)',135:'168(14;0)',136:'169(14;0)',137:'171(14;0)',138:'172(14;0)',139:'173(14;0)',140:'175(14;0)',141:'176(14;0)',142:'177(14;0)',143:'179(14;0)',
    144:'180(15;0)',145:'181(15;0)',146:'183(15;0)',147:'184(15;0)',148:'186(15;0)',149:'187(15;0)',150:'188(15;0)',151:'190(15;0)',152:'191(15;0)',153:'192(16+)',154:'192+(16+)',155:'192+(16+)',156:'192+(16+)',
    157:'192+(16+)',158:'192+(16+)',159:'192+(16+)',160:'192+(16+)',161:'192+(16+)',162:'192+(16+)',163:'192+(16+)',164:'192+(16+)',165:'192+(16+)',166:'192+(16+)',167:'192+(16+)',168:'192+(16+)',169:'192+(16+)',
    170:'192+(16+)',171:'192+(16+)',172:'192+(16+)',173:'192+(16+)',174:'192+(16+)',175:'192+(16+)'
  }
};

const ageGroups = [
  { value: '2-6to8', label: '2세 6~8개월' }, { value: '2-9to11', label: '2세 9~11개월' },
  { value: '3-0to5', label: '3세 0~5개월' }, { value: '3-6to11', label: '3세 6~11개월' },
  { value: '4-0to5', label: '4세 0~5개월' }, { value: '4-6to11', label: '4세 6~11개월' },
  { value: '5-0to5', label: '5세 0~5개월' }, { value: '5-6to11', label: '5세 6~11개월' },
  { value: '6-0to5', label: '6세 0~5개월' }, { value: '6-6to11', label: '6세 6~11개월' },
  { value: '7-0to5', label: '7세 0~5개월' }, { value: '7-6to11', label: '7세 6~11개월' },
  { value: '8-0to5', label: '8세 0~5개월' }, { value: '8-6to11', label: '8세 6~11개월' },
  { value: '9-0to5', label: '9세 0~5개월' }, { value: '9-6to11', label: '9세 6~11개월' },
  { value: '10', label: '10세' }, { value: '11', label: '11세' }, { value: '12', label: '12세' },
  { value: '13', label: '13세' }, { value: '14', label: '14세' }, { value: '15', label: '15세' },
  { value: '16+', label: '16세 이상' }
];

function App() {
  const [ageGroup, setAgeGroup] = useState('');
  const [receptiveScore, setReceptiveScore] = useState('');
  const [expressiveScore, setExpressiveScore] = useState('');
  const [results, setResults] = useState(null);
  const [copied, setCopied] = useState({});

  const calculatePercentile = (score, normData) => {
    if (!score || !normData) return null;
    const scoreNum = parseInt(score);
    const percentiles = Object.keys(normData).map(Number).sort((a, b) => a - b);
    
    if (scoreNum < normData[10]) return '10%ile 미만';
    if (scoreNum >= normData[100]) return '100%ile';
    
    for (let percentile of percentiles) {
      if (normData[percentile] === scoreNum) return `${percentile}%ile`;
    }
    
    for (let i = 0; i < percentiles.length - 1; i++) {
      const lowerP = percentiles[i];
      const upperP = percentiles[i + 1];
      if (scoreNum > normData[lowerP] && scoreNum < normData[upperP]) {
        return `${lowerP}~${upperP}%ile`;
      }
    }
    return null;
  };

  const getAgeEquivalent = (score, type) => {
    const scoreNum = parseInt(score);
    const data = ageEquivalentData[type];
    
    if (data[scoreNum]) {
      const ageStr = data[scoreNum];
      if (typeof ageStr === 'string') return ageStr;
      
      const months = ageStr;
      const years = Math.floor(months / 12);
      const remainingMonths = months % 12;
      return remainingMonths > 0 ? `${years}세 ${remainingMonths}개월` : `${years}세`;
    }
    
    return '범위 초과';
  };

  const getStandardScore = (score, norms) => {
    const scoreNum = parseInt(score);
    
    if (scoreNum < norms.minus2sd) {
      return '-2SD 미만';
    } else if (scoreNum >= norms.minus2sd && scoreNum < norms.minus1sd) {
      return '-2SD ~ -1SD';
    } else if (scoreNum >= norms.minus1sd && scoreNum < norms.mean) {
      return '-1SD ~ M';
    } else {
      return '>M';
    }
  };

  const handleCalculate = () => {
    if (!ageGroup || !receptiveScore || !expressiveScore) {
      alert('모든 항목을 입력해주세요.');
      return;
    }

    const norms = percentileNorms[ageGroup];
    const stdNorms = standardScoreNorms[ageGroup];
    
    const receptivePercentile = calculatePercentile(receptiveScore, norms.receptive);
    const expressivePercentile = calculatePercentile(expressiveScore, norms.expressive);
    
    const receptiveAge = getAgeEquivalent(receptiveScore, 'receptive');
    const expressiveAge = getAgeEquivalent(expressiveScore, 'expressive');
    
    const receptiveStd = getStandardScore(receptiveScore, stdNorms.receptive);
    const expressiveStd = getStandardScore(expressiveScore, stdNorms.expressive);

    setResults({
      receptivePercentile,
      expressivePercentile,
      receptiveAge,
      expressiveAge,
      receptiveStd,
      expressiveStd
    });
  };

  const handleReset = () => {
    setAgeGroup('');
    setReceptiveScore('');
    setExpressiveScore('');
    setResults(null);
    setCopied({});
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ ...copied, [key]: true });
      setTimeout(() => {
        setCopied({ ...copied, [key]: false });
      }, 2000);
    } catch (err) {
      console.error('복사 실패:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="text-indigo-600" size={32} />
            <h1 className="text-3xl font-bold text-gray-800">REVT 점수 계산기</h1>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                아동 연령
              </label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              >
                <option value="">연령을 선택하세요</option>
                {ageGroups.map(group => (
                  <option key={group.value} value={group.value}>{group.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                수용어휘 점수
              </label>
              <input
                type="number"
                value={receptiveScore}
                onChange={(e) => setReceptiveScore(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="수용어휘 점수를 입력하세요"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                표현어휘 점수
              </label>
              <input
                type="number"
                value={expressiveScore}
                onChange={(e) => setExpressiveScore(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="표현어휘 점수를 입력하세요"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCalculate}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
              >
                계산하기
              </button>
              <button
                onClick={handleReset}
                className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                초기화
              </button>
            </div>
          </div>
        </div>

        {results && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="text-green-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-800">검사 결과</h2>
            </div>
            
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-5 border-l-4 border-blue-500">
                <h3 className="font-semibold text-gray-700 mb-3 text-lg">수용어휘</h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">원점수: <span className="font-semibold">{receptiveScore}점</span></p>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-blue-700">백분위: {results.receptivePercentile}</p>
                    <button
                      onClick={() => handleCopy(results.receptivePercentile, 'receptivePercentile')}
                      className="p-1.5 hover:bg-blue-200 rounded transition-colors"
                      title="복사"
                    >
                      {copied.receptivePercentile ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-blue-600" size={16} />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-blue-700">등가연령: {results.receptiveAge}</p>
                    <button
                      onClick={() => handleCopy(results.receptiveAge, 'receptiveAge')}
                      className="p-1.5 hover:bg-blue-200 rounded transition-colors"
                      title="복사"
                    >
                      {copied.receptiveAge ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-blue-600" size={16} />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-blue-700">표준점수: {results.receptiveStd}</p>
                    <button
                      onClick={() => handleCopy(results.receptiveStd, 'receptiveStd')}
                      className="p-1.5 hover:bg-blue-200 rounded transition-colors"
                      title="복사"
                    >
                      {copied.receptiveStd ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-blue-600" size={16} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-5 border-l-4 border-purple-500">
                <h3 className="font-semibold text-gray-700 mb-3 text-lg">표현어휘</h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">원점수: <span className="font-semibold">{expressiveScore}점</span></p>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-purple-700">백분위: {results.expressivePercentile}</p>
                    <button
                      onClick={() => handleCopy(results.expressivePercentile, 'expressivePercentile')}
                      className="p-1.5 hover:bg-purple-200 rounded transition-colors"
                      title="복사"
                    >
                      {copied.expressivePercentile ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-purple-600" size={16} />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-purple-700">등가연령: {results.expressiveAge}</p>
                    <button
                      onClick={() => handleCopy(results.expressiveAge, 'expressiveAge')}
                      className="p-1.5 hover:bg-purple-200 rounded transition-colors"
                      title="복사"
                    >
                      {copied.expressiveAge ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-purple-600" size={16} />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-purple-700">표준점수: {results.expressiveStd}</p>
                    <button
                      onClick={() => handleCopy(results.expressiveStd, 'expressiveStd')}
                      className="p-1.5 hover:bg-purple-200 rounded transition-colors"
                      title="복사"
                    >
                      {copied.expressiveStd ? (
                        <Check className="text-green-600" size={16} />
                      ) : (
                        <Copy className="text-purple-600" size={16} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                ✅ </strong> 백분위, 등가연령, 표준점수를 한 번에 확인하고 복사할 수 있습니다.
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-8 mb-4 text-center">
          <p className="text-xs text-gray-500 leading-relaxed">
            본 프로그램은 이화여자대학교 아동언어연구실에서 연구 목적으로 개발되었습니다.<br />
            연구실 내부 사용만 허용되며, 무단 배포, 공유 및 복제를 금합니다.
          </p>
          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
            This program was developed by the Ewha Child Language Lab for research purposes.<br />
            Unauthorized distribution, sharing, or reproduction is strictly prohibited.
            Contact: minji.k@ewha.ac.kr
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
