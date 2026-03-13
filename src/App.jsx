import { useState, useMemo, useRef, useEffect } from "react";
import { db } from './firebase.js';
import { collection, onSnapshot, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

/* ─── TOÀN BỘ DỮ LIỆU 231 THIẾT BỊ ─── */
const RAW_DEVICES = [{"id":1,"ma":"MI001","ten":"Máy in","nhanHieu":"Canon LBP 2900","serial":"","nam":null,"nguoiDung":"Bác sĩ Hùng","cauHinh":"","ghiChu":"","phongBan":"Ban Giám đốc"},{"id":2,"ma":"MT001","ten":"Màn hình máy tính","nhanHieu":"Samsung","serial":"","nam":null,"nguoiDung":"Bác sĩ Thạch","cauHinh":"","ghiChu":"24 inch","phongBan":"Ban Giám đốc"},{"id":3,"ma":"MT002","ten":"Màn hình máy tính","nhanHieu":"","serial":"","nam":null,"nguoiDung":"Bác sĩ Hà","cauHinh":"","ghiChu":"24 inch","phongBan":"Ban Giám đốc"},{"id":4,"ma":"MT003","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Bác sĩ Hùng","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"","phongBan":"Ban Giám đốc"},{"id":5,"ma":"MT004","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Bác sĩ Hùng","cauHinh":"","ghiChu":"","phongBan":"Ban Giám đốc"},{"id":6,"ma":"MT005","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":2026,"nguoiDung":"Bác sĩ Khang","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"","phongBan":"Ban Giám đốc"},{"id":7,"ma":"MT006","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":2026,"nguoiDung":"Bác sĩ Khang","cauHinh":"","ghiChu":"","phongBan":"Ban Giám đốc"},{"id":8,"ma":"US001","ten":"Lưu điện","nhanHieu":"Santak 1250","serial":"G435-A8443530518","nam":2024,"nguoiDung":"IT","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":9,"ma":"US002","ten":"Lưu điện","nhanHieu":"Santak 1000","serial":"130723-01980572","nam":null,"nguoiDung":"IT","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":10,"ma":"SV001","ten":"Máy chủ Dell","nhanHieu":"Dell","serial":"","nam":null,"nguoiDung":"IT","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":11,"ma":"SV003","ten":"Máy chủ IBM","nhanHieu":"IBM","serial":"","nam":null,"nguoiDung":"IT","cauHinh":"","ghiChu":"Dự phòng","phongBan":"IT"},{"id":12,"ma":"SV004","ten":"Máy chủ LIS","nhanHieu":"Gigabyte","serial":"","nam":2025,"nguoiDung":"IT","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":13,"ma":"SV002","ten":"Máy chủ PACS","nhanHieu":"HP","serial":"","nam":null,"nguoiDung":"IT","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":14,"ma":"LT001","ten":"Máy tính xách tay","nhanHieu":"Dell","serial":"","nam":null,"nguoiDung":"Vinh","cauHinh":"","ghiChu":"Phục vụ sinh hoạt chuyên môn","phongBan":"IT"},{"id":15,"ma":"LT002","ten":"Máy tính xách tay","nhanHieu":"HP","serial":"","nam":null,"nguoiDung":"Vinh","cauHinh":"","ghiChu":"Cũ, chậm","phongBan":"IT"},{"id":16,"ma":"MT007","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Vinh","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":17,"ma":"MT008","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Vinh","cauHinh":"","ghiChu":"","phongBan":"IT"},{"id":18,"ma":"US006","ten":"Lưu điện","nhanHieu":"Santak C1K","serial":"231019-12440123","nam":2024,"nguoiDung":"Siêu âm","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":19,"ma":"US007","ten":"Lưu điện","nhanHieu":"Santak C1K","serial":"200623-50580152","nam":null,"nguoiDung":"Siêu âm","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":20,"ma":"MI034","ten":"Máy in","nhanHieu":"Epson L1210","serial":"XAJX006063","nam":2024,"nguoiDung":"Nội soi","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":21,"ma":"MI035","ten":"Máy in","nhanHieu":"Epson L1110","serial":"X5NF019378","nam":null,"nguoiDung":"Siêu âm 11","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":22,"ma":"MI036","ten":"Máy in","nhanHieu":"Epson L1210","serial":"X8LC033861","nam":null,"nguoiDung":"Siêu âm 12","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":23,"ma":"MI037","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA806052","nam":null,"nguoiDung":"Xquang","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":24,"ma":"LT004","ten":"Máy tính xách tay","nhanHieu":"Dell","serial":"","nam":null,"nguoiDung":"Xquang","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":25,"ma":"MT107","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Xquang","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"XQUANG","phongBan":"Khoa CLS"},{"id":26,"ma":"MT108","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"010INYDBA770","nam":null,"nguoiDung":"Xquang","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":27,"ma":"MT109","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nội soi","cauHinh":"RAM: 12 GB, HDD 1 TB","ghiChu":"NOISOI","phongBan":"Khoa CLS"},{"id":28,"ma":"MT110","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"252211DBF3W01","nam":2025,"nguoiDung":"Nội soi","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":29,"ma":"MT111","ten":"Máy tính để bàn","nhanHieu":"Dell","serial":"/1CMKL83/...","nam":null,"nguoiDung":"Siêu âm 11","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"","phongBan":"Khoa CLS"},{"id":30,"ma":"MT112","ten":"Màn hình máy tính","nhanHieu":"Dell","serial":"YOYJ604KDH9B","nam":null,"nguoiDung":"Siêu âm 11","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":31,"ma":"MT113","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"180221228504843","nam":null,"nguoiDung":"Siêu âm 12","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"SIEUAM02","phongBan":"Khoa CLS"},{"id":32,"ma":"MT114","ten":"Màn hình máy tính","nhanHieu":"Dell","serial":"","nam":null,"nguoiDung":"Siêu âm 12","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":33,"ma":"MT115","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Citi","cauHinh":"RAM: 8 GB, SSD 1 TB","ghiChu":"CITI","phongBan":"Khoa CLS"},{"id":34,"ma":"MT116","ten":"Màn hình máy tính","nhanHieu":"Dell","serial":"64CDC7CLC3EU","nam":null,"nguoiDung":"Citi","cauHinh":"","ghiChu":"","phongBan":"Khoa CLS"},{"id":35,"ma":"MI042","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA323745","nam":null,"nguoiDung":"Thận nhân tạo","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":36,"ma":"MI043","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA130224","nam":null,"nguoiDung":"Phòng Cấp cứu","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":37,"ma":"MI044","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MGQA210198","nam":null,"nguoiDung":"Phòng Cấp cứu","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":38,"ma":"IP001","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2026,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":39,"ma":"IP002","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2026,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":40,"ma":"MT123","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thận nhân tạo","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":41,"ma":"MT124","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"LRUSS0034239","nam":null,"nguoiDung":"Thận nhân tạo","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":42,"ma":"MT125","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Phòng Cấp cứu","cauHinh":"RAM: 4 GB, SSD 240 GB","ghiChu":"CAPCUU","phongBan":"Khoa Cấp cứu"},{"id":43,"ma":"MT126","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"611INSE0E478","nam":null,"nguoiDung":"Phòng Cấp cứu","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":44,"ma":"MT127","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"190245327701200","nam":null,"nguoiDung":"Phòng Cấp cứu","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"CAPCUU01","phongBan":"Khoa Cấp cứu"},{"id":45,"ma":"MT128","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"611INAR0X736","nam":null,"nguoiDung":"Phòng Cấp cứu","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":46,"ma":"MT129","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":2025,"nguoiDung":"Phòng Cấp cứu","cauHinh":"RAM: 8 GB, SSD 256 GB","ghiChu":"CAPCUU03","phongBan":"Khoa Cấp cứu"},{"id":47,"ma":"MT130","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"252211F8B3W01","nam":2025,"nguoiDung":"Phòng Cấp cứu","cauHinh":"","ghiChu":"","phongBan":"Khoa Cấp cứu"},{"id":48,"ma":"MI007","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MGQA155604","nam":null,"nguoiDung":"Kho dược","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":49,"ma":"MI008","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MQCA373061","nam":null,"nguoiDung":"Thi","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":50,"ma":"MI009","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NDMA889251","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":51,"ma":"MI010","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MGQA386741","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":52,"ma":"MI011","ten":"Máy in","nhanHieu":"ZyWell Zy301","serial":"ZY22032100176","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"In bill","phongBan":"Khoa Dược"},{"id":53,"ma":"MI012","ten":"Máy in","nhanHieu":"Solopos SLP80B","serial":"2103260189","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"In bill","phongBan":"Khoa Dược"},{"id":54,"ma":"BC001","ten":"Máy quét mã vạch","nhanHieu":"QUICKSCAN QD2430","serial":"G18C96754","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":55,"ma":"BC002","ten":"Máy quét mã vạch","nhanHieu":"Newland HR2081-SF","serial":"CD01159","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":56,"ma":"MT029","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Kho dược","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"KHOCHINH","phongBan":"Khoa Dược"},{"id":57,"ma":"MT030","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"704INPT55160","nam":null,"nguoiDung":"Kho dược","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":58,"ma":"MT031","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"200771471200322","nam":null,"nguoiDung":"Quỳnh","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"DUOC2","phongBan":"Khoa Dược"},{"id":59,"ma":"MT032","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"803INJL19372","nam":null,"nguoiDung":"Quỳnh","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":60,"ma":"MT033","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thi","cauHinh":"RAM: 4 GB, SSD 240 GB","ghiChu":"DUOC4","phongBan":"Khoa Dược"},{"id":61,"ma":"MT034","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"T1KSS0034219","nam":null,"nguoiDung":"Thi","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":62,"ma":"MT035","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Hậu","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"DUOC4","phongBan":"Khoa Dược"},{"id":63,"ma":"MT036","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"T1KSS0034219","nam":null,"nguoiDung":"Hậu","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":64,"ma":"MT037","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Khoa Dược","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"DUOC05","phongBan":"Khoa Dược"},{"id":65,"ma":"MT038","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24310B1B83W01","nam":null,"nguoiDung":"Khoa Dược","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":66,"ma":"MT039","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"cô Oanh","cauHinh":"RAM: 12 GB, HDD 1 TB","ghiChu":"MAYCOOANH","phongBan":"Khoa Dược"},{"id":67,"ma":"MT040","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"811INUB1B494","nam":null,"nguoiDung":"cô Oanh","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":68,"ma":"MT041","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"QUAYDUOC","phongBan":"Khoa Dược"},{"id":69,"ma":"MT042","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"TOCSV001859N","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":70,"ma":"MT043","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"BAOHIEM","phongBan":"Khoa Dược"},{"id":71,"ma":"MT044","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24310B2EF3W01","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":72,"ma":"MT045","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"QUAYTHUOC3","phongBan":"Khoa Dược"},{"id":73,"ma":"MT046","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"705NTMXEC995","nam":null,"nguoiDung":"Quầy thuốc","cauHinh":"","ghiChu":"","phongBan":"Khoa Dược"},{"id":74,"ma":"MI020","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA492997","nam":null,"nguoiDung":"Răng hàm mặt","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":75,"ma":"MI021","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NDMA771142","nam":null,"nguoiDung":"Ngoại 2","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":76,"ma":"MI022","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MGQA469204","nam":null,"nguoiDung":"Điện tim","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":77,"ma":"MI023","ten":"Máy in","nhanHieu":"Epson L1210","serial":"X8LC026912","nam":null,"nguoiDung":"Điện tim","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":78,"ma":"MI024","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MGQA331270","nam":null,"nguoiDung":"Sản","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":79,"ma":"MI025","ten":"Máy in","nhanHieu":"Epson L1210","serial":"X8LC029166","nam":2024,"nguoiDung":"Sản","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":80,"ma":"MI026","ten":"Máy in","nhanHieu":"Epson L805","serial":"W7ZK131136","nam":null,"nguoiDung":"Tai Mũi Họng","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":81,"ma":"MI027","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA155718","nam":null,"nguoiDung":"Tai Mũi Họng","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":82,"ma":"MI028","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MDMA521555","nam":null,"nguoiDung":"Nội 3","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":83,"ma":"MI029","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA474064","nam":null,"nguoiDung":"Nội 2","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":84,"ma":"MI030","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NDMA581485","nam":null,"nguoiDung":"Nội (phòng 14)","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":85,"ma":"MI031","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA620521","nam":null,"nguoiDung":"Mắt","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":86,"ma":"MI032","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MQCA704621","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":87,"ma":"MI033","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA404027","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":88,"ma":"MT073","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":2023,"nguoiDung":"Răng hàm mặt","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"","phongBan":"Khoa Khám"},{"id":89,"ma":"MT074","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"T1KSS0034219","nam":null,"nguoiDung":"Răng hàm mặt","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":90,"ma":"MT075","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Ngoại 2","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"KHAMNGOAI","phongBan":"Khoa Khám"},{"id":91,"ma":"MT076","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"908INRC60414","nam":null,"nguoiDung":"Ngoại 2","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":92,"ma":"MT077","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Điện tim","cauHinh":"RAM: 4 GB, SSD 240 GB","ghiChu":"NOIKHOP","phongBan":"Khoa Khám"},{"id":93,"ma":"MT078","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"609INJLOT572","nam":null,"nguoiDung":"Điện tim","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":94,"ma":"MT079","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"200366275800895","nam":null,"nguoiDung":"Điện tim","cauHinh":"RAM: 4 GB, SSD 250 GB","ghiChu":"XETNGHIEM","phongBan":"Khoa Khám"},{"id":95,"ma":"MT080","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24310B1BF3W01","nam":null,"nguoiDung":"Điện tim","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":96,"ma":"MT081","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Sản","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"KHAMSAN","phongBan":"Khoa Khám"},{"id":97,"ma":"MT082","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"508INTXOU113","nam":null,"nguoiDung":"Sản","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":98,"ma":"MT083","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"190245327704344","nam":null,"nguoiDung":"Sản","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"PSIEUAM","phongBan":"Khoa Khám"},{"id":99,"ma":"MT084","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"TOCSS002857M","nam":null,"nguoiDung":"Sản","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":100,"ma":"MT085","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Tai Mũi Họng","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"TAIMUIHONG","phongBan":"Khoa Khám"},{"id":101,"ma":"MT086","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"612INWA00729","nam":null,"nguoiDung":"Tai Mũi Họng","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":102,"ma":"MT087","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"170604567704578","nam":null,"nguoiDung":"Tai Mũi Họng","cauHinh":"RAM: 4 GB, SSD 240 GB","ghiChu":"TAIMUIHONG2","phongBan":"Khoa Khám"},{"id":103,"ma":"MT088","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"011INPT2L296","nam":null,"nguoiDung":"Tai Mũi Họng","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":104,"ma":"MT089","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nội 3","cauHinh":"RAM: 4 GB, SSD 256 GB","ghiChu":"DOCPHIM","phongBan":"Khoa Khám"},{"id":105,"ma":"MT090","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"","nam":null,"nguoiDung":"Nội 3","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":106,"ma":"MT091","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nội 2","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"KHAMNOI","phongBan":"Khoa Khám"},{"id":107,"ma":"MT092","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"T0CSV001859M","nam":null,"nguoiDung":"Nội 2","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":108,"ma":"MT093","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"170604567703534","nam":null,"nguoiDung":"Nội 2","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"KHAMNOIP101","phongBan":"Khoa Khám"},{"id":109,"ma":"MT094","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Nội 2","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":110,"ma":"MT095","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nội (phòng 14)","cauHinh":"RAM: 4 GB, SSD 240 GB","ghiChu":"KHAMNOI14","phongBan":"Khoa Khám"},{"id":111,"ma":"MT096","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24130F9D93W01","nam":null,"nguoiDung":"Nội (phòng 14)","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":112,"ma":"MT097","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nội (phòng 14)","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"KHAMNOI142","phongBan":"Khoa Khám"},{"id":113,"ma":"MT098","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"","nam":null,"nguoiDung":"Nội (phòng 14)","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":114,"ma":"MT099","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Mắt","cauHinh":"RAM: 4 GB, SSD 240 GB","ghiChu":"PHONGMAT","phongBan":"Khoa Khám"},{"id":115,"ma":"MT100","ten":"Màn hình máy tính","nhanHieu":"Philips","serial":"ZV12212000545","nam":null,"nguoiDung":"Mắt","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":116,"ma":"MT101","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"KHAMNHI01","phongBan":"Khoa Khám"},{"id":117,"ma":"MT102","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"TOCSV001859M","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":118,"ma":"MT103","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"KHAMNHI03","phongBan":"Khoa Khám"},{"id":119,"ma":"MT104","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24260CD343W01","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":120,"ma":"MT105","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"KHAMNHI","phongBan":"Khoa Khám"},{"id":121,"ma":"MT106","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"805NTPCFN048","nam":null,"nguoiDung":"Phòng khám nhi","cauHinh":"","ghiChu":"","phongBan":"Khoa Khám"},{"id":122,"ma":"MI049","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NDMA794077","nam":null,"nguoiDung":"Ngoại","cauHinh":"","ghiChu":"","phongBan":"Ngoại"},{"id":123,"ma":"IP007","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2025,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Ngoại"},{"id":124,"ma":"MT141","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Ngoại","cauHinh":"RAM: 8 GB, SSD 256 GB","ghiChu":"KHOASAN","phongBan":"Ngoại"},{"id":125,"ma":"MT142","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"252211DC83W01","nam":null,"nguoiDung":"Ngoại","cauHinh":"","ghiChu":"","phongBan":"Ngoại"},{"id":126,"ma":"MT143","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Ngoại","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"HOISUC","phongBan":"Ngoại"},{"id":127,"ma":"MT144","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"ACROD17","nam":null,"nguoiDung":"Ngoại","cauHinh":"","ghiChu":"","phongBan":"Ngoại"},{"id":128,"ma":"MI046","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA815785","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":129,"ma":"MI047","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA492996","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":130,"ma":"MI048","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NDMA923971","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":131,"ma":"IP003","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2025,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":132,"ma":"IP004","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2025,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":133,"ma":"IP005","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2025,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":134,"ma":"MT133","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"210484649701967","nam":null,"nguoiDung":"Nhi","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"LUUBENH03","phongBan":"Nhi"},{"id":135,"ma":"MT134","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"807INHZ16481","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":136,"ma":"MT135","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nhi","cauHinh":"RAM: 6 GB, HDD 1 TB","ghiChu":"ADMIN-PC","phongBan":"Nhi"},{"id":137,"ma":"MT136","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":138,"ma":"MT137","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nhi","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"PHONGRHM","phongBan":"Nhi"},{"id":139,"ma":"MT138","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"811INWA22313","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":140,"ma":"MT139","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nhi","cauHinh":"RAM: 8 GB, SSD 256 GB","ghiChu":"KHOANHI05","phongBan":"Nhi"},{"id":141,"ma":"MT140","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"252211F3D3W01","nam":null,"nguoiDung":"Nhi","cauHinh":"","ghiChu":"","phongBan":"Nhi"},{"id":142,"ma":"MI045","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA125495","nam":null,"nguoiDung":"Nội","cauHinh":"","ghiChu":"","phongBan":"Nội"},{"id":143,"ma":"IP006","ten":"Máy tính bảng","nhanHieu":"IPAD A16","serial":"","nam":2025,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Nội"},{"id":144,"ma":"MT131","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Nội","cauHinh":"RAM: 8 GB, SSD 256 GB","ghiChu":"H510-16","phongBan":"Nội"},{"id":145,"ma":"MT132","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"252211FB83W01","nam":null,"nguoiDung":"Nội","cauHinh":"","ghiChu":"","phongBan":"Nội"},{"id":146,"ma":"US008","ten":"Lưu điện","nhanHieu":"Santak 1250","serial":"G435-A8443550145","nam":null,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":147,"ma":"US009","ten":"Lưu điện","nhanHieu":"Santak 1000","serial":"161208-75750267","nam":null,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":148,"ma":"US010","ten":"Lưu điện","nhanHieu":"Santak 1250","serial":"G4S3-A1114520080","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":149,"ma":"PH001","ten":"Máy Photocopy","nhanHieu":"KONICA MINOLTA Bizhub 195","serial":"A3R2041101174","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":150,"ma":"SC002","ten":"Máy Scan","nhanHieu":"Canon LiDE 300","serial":"KNTM60801","nam":2023,"nguoiDung":"Phòng Kế toán","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":151,"ma":"MI013","ten":"Máy in","nhanHieu":"Canon LBP241DW","serial":"NKEA032128","nam":null,"nguoiDung":"Thông","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":152,"ma":"MI014","ten":"Máy in","nhanHieu":"Canon LBP3300","serial":"LQHA592499","nam":null,"nguoiDung":"Oanh","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":153,"ma":"MI015","ten":"Máy in","nhanHieu":"Epson LQ 310","serial":"R9DY140955","nam":null,"nguoiDung":"Thư","cauHinh":"","ghiChu":"In kim","phongBan":"Phòng Kế toán"},{"id":154,"ma":"MI016","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MQCA644600","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":155,"ma":"MI017","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA967804","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":156,"ma":"MI018","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA146293","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":157,"ma":"MI019","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"MGQA343305","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":158,"ma":"BC003","ten":"Máy quét mã vạch","nhanHieu":"QUICKSCAN QD2430","serial":"G18C39414","nam":2024,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":159,"ma":"BC004","ten":"Máy quét mã vạch","nhanHieu":"Zebra DS4608","serial":"21327010552054","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":160,"ma":"BC005","ten":"Máy quét mã vạch","nhanHieu":"Zebra DS4608","serial":"23065010554319","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":161,"ma":"BC008","ten":"Máy quét mã vạch","nhanHieu":"QUICKSCAN QD2430","serial":"G18C39447","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":162,"ma":"BC009","ten":"Máy quét mã vạch","nhanHieu":"QUICKSCAN QD2430","serial":"G16H65908","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":163,"ma":"MT047","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Kế toán bảo hiểm","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"KTBH","phongBan":"Phòng Kế toán"},{"id":164,"ma":"MT048","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"T1KSS0034219","nam":null,"nguoiDung":"Kế toán bảo hiểm","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":165,"ma":"MT049","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thông","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"KETOAN033","phongBan":"Phòng Kế toán"},{"id":166,"ma":"MT050","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Thông","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":167,"ma":"MT051","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Oanh","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"THUNGAN05","phongBan":"Phòng Kế toán"},{"id":168,"ma":"MT052","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"903INKH30821","nam":null,"nguoiDung":"Oanh","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":169,"ma":"MT053","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"200568954400676","nam":null,"nguoiDung":"Nhân","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"PKETOAN","phongBan":"Phòng Kế toán"},{"id":170,"ma":"MT054","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24510338E3W01","nam":null,"nguoiDung":"Nhân","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":171,"ma":"MT055","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Tố Nga","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"NTTNGA","phongBan":"Phòng Kế toán"},{"id":172,"ma":"MT056","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"403INVM4Y415","nam":null,"nguoiDung":"Tố Nga","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":173,"ma":"MT057","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thư","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"KTVN","phongBan":"Phòng Kế toán"},{"id":174,"ma":"MT058","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"LNF080354238","nam":null,"nguoiDung":"Thư","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":175,"ma":"MT059","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"cô Hoa","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"KETOAN03","phongBan":"Phòng Kế toán"},{"id":176,"ma":"MT060","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"410INYD5J746","nam":null,"nguoiDung":"cô Hoa","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":177,"ma":"MT061","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"TN","phongBan":"Phòng Kế toán"},{"id":178,"ma":"MT062","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"803INRC3C990","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":179,"ma":"MT063","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"THUNGAN03","phongBan":"Phòng Kế toán"},{"id":180,"ma":"MT064","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24510338B3W01","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":181,"ma":"MT065","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"RAM: 12 GB, SSD 250 GB","ghiChu":"THUNGANTRET3","phongBan":"Phòng Kế toán"},{"id":182,"ma":"MT066","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"T1KSV0014228","nam":null,"nguoiDung":"Thu ngân trệt","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":183,"ma":"MT067","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"THUNGANT2_2","phongBan":"Phòng Kế toán"},{"id":184,"ma":"MT068","ten":"Màn hình máy tính","nhanHieu":"HP","serial":"3CQ3350QCL","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":185,"ma":"MT069","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"THUNGANT2","phongBan":"Phòng Kế toán"},{"id":186,"ma":"MT070","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"2522120C53W01","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":187,"ma":"MT071","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"RAM: 8 GB, SSD 256 GB","ghiChu":"THUNGANT22","phongBan":"Phòng Kế toán"},{"id":188,"ma":"MT072","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Thu ngân tầng 2","cauHinh":"","ghiChu":"","phongBan":"Phòng Kế toán"},{"id":189,"ma":"US003","ten":"Lưu điện","nhanHieu":"Santak 1000","serial":"E495-A5362920531","nam":null,"nguoiDung":"CSKH","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":190,"ma":"PH002","ten":"Máy Photocopy","nhanHieu":"KONICA MINOLTA Bizhub 195","serial":"A8A5041012603","nam":null,"nguoiDung":"Phòng TC-KH","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":191,"ma":"SC001","ten":"Máy Scan","nhanHieu":"Canon LiDE 220","serial":"KJKS44065","nam":null,"nguoiDung":"Phòng TC-KH","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":192,"ma":"MI002","ten":"Máy in","nhanHieu":"Canon LBP243dw","serial":"PCHA002784","nam":null,"nguoiDung":"Trinh","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":193,"ma":"MI003","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA755495","nam":null,"nguoiDung":"cô Yến","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":194,"ma":"MI004","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA155511","nam":null,"nguoiDung":"CSKH","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":195,"ma":"MI005","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA920406","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":196,"ma":"MI006","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA463995","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":197,"ma":"BC006","ten":"Máy quét mã vạch","nhanHieu":"Zebra DS4608","serial":"21327010554091","nam":2023,"nguoiDung":"Tiếp đón","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":198,"ma":"BC007","ten":"Máy quét mã vạch","nhanHieu":"Zebra DS2208","serial":"22112010554198","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":199,"ma":"MT009","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Trinh","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"PHONGTC","phongBan":"Phòng TC-KH"},{"id":200,"ma":"MT010","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"412INEW00156","nam":null,"nguoiDung":"Trinh","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":201,"ma":"MT011","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Tâm","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"VANTHU","phongBan":"Phòng TC-KH"},{"id":202,"ma":"MT012","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"24310B1993W01","nam":null,"nguoiDung":"Tâm","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":203,"ma":"MT013","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"cô Yến","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"HANHCHINH","phongBan":"Phòng TC-KH"},{"id":204,"ma":"MT014","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"803INQU18684","nam":null,"nguoiDung":"cô Yến","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":205,"ma":"MT015","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"cô Ánh","cauHinh":"RAM: 8 GB, SSD 250 GB","ghiChu":"ADMIN-PC","phongBan":"Phòng TC-KH"},{"id":206,"ma":"MT016","ten":"Màn hình máy tính","nhanHieu":"Acer","serial":"TOCSS002857M","nam":null,"nguoiDung":"cô Ánh","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":207,"ma":"MT017","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":2023,"nguoiDung":"cô Nga","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"TCKH5","phongBan":"Phòng TC-KH"},{"id":208,"ma":"MT018","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"","nam":2023,"nguoiDung":"cô Nga","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":209,"ma":"MT019","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"190245327702375","nam":null,"nguoiDung":"cô Lan","cauHinh":"RAM: 12 GB, HDD 1 TB","ghiChu":"PHONGTIEMCHUNG","phongBan":"Phòng TC-KH"},{"id":210,"ma":"MT020","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"","nam":null,"nguoiDung":"cô Lan","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":211,"ma":"MT021","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"CSKH","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"CSKH","phongBan":"Phòng TC-KH"},{"id":212,"ma":"MT022","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"607INTX46497","nam":null,"nguoiDung":"CSKH","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":213,"ma":"MT023","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"CSKH","cauHinh":"RAM: 4 GB, HDD 1 TB","ghiChu":"PHONGKD","phongBan":"Phòng TC-KH"},{"id":214,"ma":"MT024","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"007INKH47821","nam":null,"nguoiDung":"CSKH","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":215,"ma":"MT025","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"RAM: 8 GB, SSD 250 GB","ghiChu":"PHONGDALIEU","phongBan":"Phòng TC-KH"},{"id":216,"ma":"MT026","ten":"Màn hình máy tính","nhanHieu":"Samsung","serial":"16780800","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":217,"ma":"MT027","ten":"Máy tính để bàn","nhanHieu":"Asus","serial":"190347301505507","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"RAM: 8 GB, HDD 1 TB","ghiChu":"THUNGANT2_3","phongBan":"Phòng TC-KH"},{"id":218,"ma":"MT028","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"905INJL6Y052","nam":null,"nguoiDung":"Tiếp đón","cauHinh":"","ghiChu":"","phongBan":"Phòng TC-KH"},{"id":219,"ma":"LT003","ten":"Máy tính xách tay","nhanHieu":"Acer","serial":"","nam":null,"nguoiDung":"Nhân","cauHinh":"","ghiChu":"","phongBan":"Phòng Điều dưỡng"},{"id":220,"ma":"US004","ten":"Lưu điện","nhanHieu":"Santak 2K","serial":"","nam":null,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":221,"ma":"US005","ten":"Lưu điện","nhanHieu":"Santak 2K","serial":"","nam":null,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":222,"ma":"MI038","ten":"Máy in","nhanHieu":"HT300","serial":"HT300025030483","nam":2025,"nguoiDung":"In barcode","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":223,"ma":"MI039","ten":"Máy in","nhanHieu":"Epson L1210","serial":"X8LC039730","nam":2025,"nguoiDung":"In kết quả","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":224,"ma":"MI040","ten":"Máy in","nhanHieu":"Epson L1310","serial":"VHRK059249","nam":null,"nguoiDung":"","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":225,"ma":"MI041","ten":"Máy in","nhanHieu":"Canon LBP2900","serial":"NMYA162396","nam":null,"nguoiDung":"Máy chủ cũ","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":226,"ma":"MT117","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":2025,"nguoiDung":"In barcode","cauHinh":"RAM: 8 GB, SSD 256 GB","ghiChu":"XNLAYMAU","phongBan":"Xét nghiệm"},{"id":227,"ma":"MT118","ten":"Màn hình máy tính","nhanHieu":"Philips","serial":"UK02534026232","nam":2025,"nguoiDung":"In barcode","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":228,"ma":"MT119","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"In kết quả","cauHinh":"RAM: 8 GB, SSD 240 GB","ghiChu":"XETNGHIEM","phongBan":"Xét nghiệm"},{"id":229,"ma":"MT120","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"708NTPC4V120","nam":null,"nguoiDung":"In kết quả","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"},{"id":230,"ma":"MT121","ten":"Máy tính để bàn","nhanHieu":"Gigabyte","serial":"","nam":null,"nguoiDung":"Máy chủ cũ","cauHinh":"RAM: 8 GB, HDD 256 GB","ghiChu":"SERVERXN","phongBan":"Xét nghiệm"},{"id":231,"ma":"MT122","ten":"Màn hình máy tính","nhanHieu":"LG","serial":"904INWA54425","nam":null,"nguoiDung":"Máy chủ cũ","cauHinh":"","ghiChu":"","phongBan":"Xét nghiệm"}];

const USERS = [
  { username: "admin", password: "admin123", name: "Admin IT", role: "admin", dept: "IT" },
  { username: "ketoan", password: "123456", name: "Nguyễn Thị Oanh", role: "user", dept: "Phòng Kế toán" },
  { username: "tckh", password: "123456", name: "Trần Thị Ánh", role: "user", dept: "Phòng TC-KH" },
];

const INIT_DEPTS = [
  { id:1, ten:"Ban Giám đốc", loai:"Ban lãnh đạo", truongKhoa:"BS. Trần Anh Khoa", dienThoai:"0901 234 567", email:"giamdoc@benhvien.vn", ghiChu:"Ban lãnh đạo bệnh viện",
    nhanSu:[
      {id:101,ten:"BS. Trần Anh Khoa",chucVu:"Giám đốc",dienThoai:"0901 234 567",email:"anhkhoa@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:102,ten:"BS. Nguyễn Văn Hùng",chucVu:"Phó Giám đốc",dienThoai:"0912 345 678",email:"vanhung@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:103,ten:"BS. Lê Thị Hà",chucVu:"Phó Giám đốc",dienThoai:"0923 456 789",email:"thiha@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:104,ten:"BS. Phạm Minh Thạch",chucVu:"Chuyên viên",dienThoai:"0934 567 890",email:"minhthach@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:105,ten:"BS. Võ Hoàng Khang",chucVu:"Chuyên viên",dienThoai:"0945 678 901",email:"hoangkhang@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:2, ten:"IT", loai:"Phòng chức năng", truongKhoa:"KS. Nguyễn Quốc Vinh", dienThoai:"0902 345 678", email:"it@benhvien.vn", ghiChu:"Phòng Công nghệ thông tin",
    nhanSu:[
      {id:201,ten:"KS. Nguyễn Quốc Vinh",chucVu:"Trưởng phòng IT",dienThoai:"0902 345 678",email:"quocvinh@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:202,ten:"KS. Trần Minh Tân",chucVu:"Kỹ thuật viên",dienThoai:"0913 456 789",email:"minhtan@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:203,ten:"KS. Phạm Thị Lan",chucVu:"Kỹ thuật viên",dienThoai:"0924 567 890",email:"thilan@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
    ]},
  { id:3, ten:"Khoa CLS", loai:"Khoa lâm sàng", truongKhoa:"BS. Nguyễn Thị Mai", dienThoai:"0903 456 789", email:"cls@benhvien.vn", ghiChu:"Khoa Cận lâm sàng",
    nhanSu:[
      {id:301,ten:"BS. Nguyễn Thị Mai",chucVu:"Trưởng khoa",dienThoai:"0903 456 789",email:"thimai@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:302,ten:"KTV. Trần Văn Nam",chucVu:"Kỹ thuật viên siêu âm",dienThoai:"0914 567 890",email:"vannam@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:303,ten:"KTV. Lê Thị Hoa",chucVu:"Kỹ thuật viên X-quang",dienThoai:"0925 678 901",email:"thihoa@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:304,ten:"KTV. Phạm Quốc Đạt",chucVu:"Kỹ thuật viên nội soi",dienThoai:"0936 789 012",email:"quocdat@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:4, ten:"Khoa Cấp cứu", loai:"Khoa lâm sàng", truongKhoa:"BS. Lê Văn Cường", dienThoai:"0904 567 890", email:"capcuu@benhvien.vn", ghiChu:"Khoa Cấp cứu & Hồi sức",
    nhanSu:[
      {id:401,ten:"BS. Lê Văn Cường",chucVu:"Trưởng khoa",dienThoai:"0904 567 890",email:"vancuong@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:402,ten:"BS. Nguyễn Thị Phương",chucVu:"Bác sĩ điều trị",dienThoai:"0915 678 901",email:"thiphuong@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:403,ten:"ĐD. Trần Văn Hải",chucVu:"Điều dưỡng trưởng",dienThoai:"0926 789 012",email:"vanhai@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:404,ten:"BS. Võ Thị Linh",chucVu:"Bác sĩ thận nhân tạo",dienThoai:"0937 890 123",email:"thiLinh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
    ]},
  { id:5, ten:"Khoa Dược", loai:"Khoa dược", truongKhoa:"DS. Nguyễn Thị Oanh", dienThoai:"0905 678 901", email:"duoc@benhvien.vn", ghiChu:"Khoa Dược & Vật tư y tế",
    nhanSu:[
      {id:501,ten:"DS. Nguyễn Thị Oanh",chucVu:"Trưởng khoa Dược",dienThoai:"0905 678 901",email:"thioanh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:502,ten:"DS. Trần Thị Thi",chucVu:"Dược sĩ",dienThoai:"0916 789 012",email:"thithi@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:503,ten:"DS. Phạm Văn Hậu",chucVu:"Dược sĩ kho",dienThoai:"0927 890 123",email:"vanhau@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:504,ten:"DS. Lê Thị Quỳnh",chucVu:"Dược sĩ quầy thuốc",dienThoai:"0938 901 234",email:"thiquynh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:505,ten:"NV. Nguyễn Văn Khoa",chucVu:"Nhân viên quầy thuốc",dienThoai:"0949 012 345",email:"vankhoa@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:6, ten:"Khoa Khám", loai:"Khoa lâm sàng", truongKhoa:"BS. Trần Thị Mỹ Lan", dienThoai:"0906 789 012", email:"khambenh@benhvien.vn", ghiChu:"Khoa Khám bệnh ngoại trú",
    nhanSu:[
      {id:601,ten:"BS. Trần Thị Mỹ Lan",chucVu:"Trưởng khoa",dienThoai:"0906 789 012",email:"mylan@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:602,ten:"BS. Nguyễn Hữu Đức",chucVu:"Bác sĩ Nội",dienThoai:"0917 890 123",email:"huuduc@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:603,ten:"BS. Lê Thị Sản",chucVu:"Bác sĩ Sản",dienThoai:"0928 901 234",email:"thisan@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:604,ten:"BS. Phạm Minh Mắt",chucVu:"Bác sĩ Mắt",dienThoai:"0939 012 345",email:"minheye@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:605,ten:"BS. Võ Thị TMH",chucVu:"Bác sĩ Tai Mũi Họng",dienThoai:"0940 123 456",email:"tmh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:606,ten:"BS. Trần Văn RHM",chucVu:"Bác sĩ Răng Hàm Mặt",dienThoai:"0951 234 567",email:"rhm@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:7, ten:"Ngoại", loai:"Khoa lâm sàng", truongKhoa:"BS. Nguyễn Văn Toản", dienThoai:"0907 890 123", email:"ngoai@benhvien.vn", ghiChu:"Khoa Ngoại tổng hợp",
    nhanSu:[
      {id:701,ten:"BS. Nguyễn Văn Toản",chucVu:"Trưởng khoa",dienThoai:"0907 890 123",email:"vantoan@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:702,ten:"BS. Lê Thị Hội",chucVu:"Bác sĩ điều trị",dienThoai:"0918 901 234",email:"thihoi@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:703,ten:"ĐD. Phạm Quốc Sức",chucVu:"Điều dưỡng",dienThoai:"0929 012 345",email:"quocsuc@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:8, ten:"Nhi", loai:"Khoa lâm sàng", truongKhoa:"BS. Trần Thị Trẻ", dienThoai:"0908 901 234", email:"nhi@benhvien.vn", ghiChu:"Khoa Nhi tổng hợp",
    nhanSu:[
      {id:801,ten:"BS. Trần Thị Trẻ",chucVu:"Trưởng khoa",dienThoai:"0908 901 234",email:"thitre@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:802,ten:"BS. Nguyễn Văn Nhi",chucVu:"Bác sĩ điều trị",dienThoai:"0919 012 345",email:"vannhi@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:803,ten:"ĐD. Lê Thị Hòa",chucVu:"Điều dưỡng trưởng",dienThoai:"0930 123 456",email:"thihoa2@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:804,ten:"ĐD. Phạm Văn Tuấn",chucVu:"Điều dưỡng",dienThoai:"0941 234 567",email:"vantuan@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:9, ten:"Nội", loai:"Khoa lâm sàng", truongKhoa:"BS. Lê Văn Nội", dienThoai:"0909 012 345", email:"noi@benhvien.vn", ghiChu:"Khoa Nội tổng hợp",
    nhanSu:[
      {id:901,ten:"BS. Lê Văn Nội",chucVu:"Trưởng khoa",dienThoai:"0909 012 345",email:"vannoi@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:902,ten:"BS. Nguyễn Thị Thanh",chucVu:"Bác sĩ điều trị",dienThoai:"0920 123 456",email:"thithanh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
    ]},
  { id:10, ten:"Phòng Kế toán", loai:"Phòng chức năng", truongKhoa:"KTV. Trần Tố Nga", dienThoai:"0900 123 456", email:"ketoan@benhvien.vn", ghiChu:"Phòng Tài chính - Kế toán",
    nhanSu:[
      {id:1001,ten:"KTV. Trần Tố Nga",chucVu:"Trưởng phòng",dienThoai:"0900 123 456",email:"tonga@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1002,ten:"KTV. Nguyễn Văn Thông",chucVu:"Kế toán trưởng",dienThoai:"0911 234 567",email:"vanthong@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:1003,ten:"KTV. Lê Thị Oanh",chucVu:"Kế toán",dienThoai:"0922 345 678",email:"thioanh2@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1004,ten:"KTV. Phạm Thị Thư",chucVu:"Kế toán viên",dienThoai:"0933 456 789",email:"thithu@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1005,ten:"KTV. Võ Thị Nhân",chucVu:"Kế toán bảo hiểm",dienThoai:"0944 567 890",email:"thinhan@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1006,ten:"NV. Trần Thị Hoa",chucVu:"Thu ngân trệt",dienThoai:"0955 678 901",email:"thihoa3@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1007,ten:"NV. Nguyễn Văn Long",chucVu:"Thu ngân tầng 2",dienThoai:"0966 789 012",email:"vanlong@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:11, ten:"Phòng TC-KH", loai:"Phòng chức năng", truongKhoa:"CN. Trần Thị Ánh", dienThoai:"0901 111 222", email:"tckh@benhvien.vn", ghiChu:"Phòng Tổ chức - Kế hoạch",
    nhanSu:[
      {id:1101,ten:"CN. Trần Thị Ánh",chucVu:"Trưởng phòng",dienThoai:"0901 111 222",email:"thianh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1102,ten:"CN. Nguyễn Thị Trinh",chucVu:"Chuyên viên",dienThoai:"0912 222 333",email:"thitrinh@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1103,ten:"CN. Phạm Thị Tâm",chucVu:"Văn thư",dienThoai:"0923 333 444",email:"thitam@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1104,ten:"CN. Lê Thị Yến",chucVu:"Chuyên viên",dienThoai:"0934 444 555",email:"thiyen@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1105,ten:"CN. Võ Thị Nga",chucVu:"Chuyên viên",dienThoai:"0945 555 666",email:"thiNga@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1106,ten:"NV. Trần Văn Tiếp",chucVu:"Nhân viên tiếp đón",dienThoai:"0956 666 777",email:"vantiep@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:12, ten:"Phòng Điều dưỡng", loai:"Phòng chức năng", truongKhoa:"ĐD. Nguyễn Thị Nhân", dienThoai:"0902 222 333", email:"dieuduong@benhvien.vn", ghiChu:"Phòng Điều dưỡng bệnh viện",
    nhanSu:[
      {id:1201,ten:"ĐD. Nguyễn Thị Nhân",chucVu:"Trưởng phòng điều dưỡng",dienThoai:"0902 222 333",email:"thinhan2@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1202,ten:"ĐD. Trần Văn Hùng",chucVu:"Điều dưỡng",dienThoai:"0913 333 444",email:"vanhung2@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
  { id:13, ten:"Xét nghiệm", loai:"Khoa cận lâm sàng", truongKhoa:"BS. Nguyễn Thị Kết", dienThoai:"0903 333 444", email:"xetnghiem@benhvien.vn", ghiChu:"Khoa Xét nghiệm & Giải phẫu",
    nhanSu:[
      {id:1301,ten:"BS. Nguyễn Thị Kết",chucVu:"Trưởng khoa",dienThoai:"0903 333 444",email:"thiket@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1302,ten:"KTV. Trần Văn Mã",chucVu:"Kỹ thuật viên barcode",dienThoai:"0914 444 555",email:"vanma@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
      {id:1303,ten:"KTV. Lê Thị Kết",chucVu:"Kỹ thuật viên in kết quả",dienThoai:"0925 555 666",email:"thiket2@bv.vn",gioiTinh:"Nữ",trangThai:"Đang làm"},
      {id:1304,ten:"KTV. Phạm Văn Quả",chucVu:"Kỹ thuật viên xét nghiệm",dienThoai:"0936 666 777",email:"vanqua@bv.vn",gioiTinh:"Nam",trangThai:"Đang làm"},
    ]},
];

const PHONG_BANS = ["Ban Giám đốc","IT","Khoa CLS","Khoa Cấp cứu","Khoa Dược","Khoa Khám","Ngoại","Nhi","Nội","Phòng Kế toán","Phòng TC-KH","Phòng Điều dưỡng","Xét nghiệm"];
const LOAI_TB = { MT:"Màn hình/PC", MI:"Máy in", US:"Lưu điện", BC:"Máy quét MV", IP:"Máy tính bảng", SV:"Máy chủ", LT:"Laptop", PH:"Photocopy", SC:"Máy scan" };

const typeColor = { MT:"#3b82f6", MI:"#10b981", US:"#f59e0b", BC:"#8b5cf6", IP:"#ec4899", SV:"#ef4444", LT:"#6366f1", PH:"#14b8a6", SC:"#f97316" };
const typeBg = { MT:"#eff6ff", MI:"#f0fdf4", US:"#fffbeb", BC:"#f5f3ff", IP:"#fdf2f8", SV:"#fef2f2", LT:"#eef2ff", PH:"#f0fdfa", SC:"#fff7ed" };

const statusColors = { "Chờ xử lý":"#f59e0b", "Đang xử lý":"#3b82f6", "Hoàn thành":"#10b981", "Từ chối":"#ef4444" };
const statusBg = { "Chờ xử lý":"#fffbeb","Đang xử lý":"#eff6ff","Hoàn thành":"#f0fdf4","Từ chối":"#fef2f2" };

const priorityColor = { "Khẩn cấp":"#ef4444","Cao":"#f97316","Trung bình":"#f59e0b","Thấp":"#6b7280" };

const INIT_TICKETS = [
  {id:"SC-001",tieuDe:"Máy in MI014 không kéo giấy",thietBiId:152,phongBan:"Phòng Kế toán",nguoiGui:"Nguyễn Thị Oanh",ngayGui:"2026-03-01",moTa:"Máy in Canon LBP3300 (Oanh) không kéo giấy vào được, kẹt giấy thường xuyên.",uuTien:"Cao",trangThai:"Hoàn thành",ghiChuIT:"Đã vệ sinh trục kéo giấy, thay pickup roller",ngayXuLy:"2026-03-02"},
  {id:"SC-002",tieuDe:"Máy tính MT049 chạy chậm",thietBiId:165,phongBan:"Phòng Kế toán",nguoiGui:"Nguyễn Văn Thông",ngayGui:"2026-03-05",moTa:"Máy tính Gigabyte (Thông) khởi động rất chậm, mất hơn 5 phút mới vào được Windows.",uuTien:"Trung bình",trangThai:"Đang xử lý",ghiChuIT:"Đang kiểm tra ổ cứng, dọn dẹp phần mềm",ngayXuLy:null},
  {id:"SC-003",tieuDe:"Lưu điện US001 báo lỗi",thietBiId:8,phongBan:"IT",nguoiGui:"Admin IT",ngayGui:"2026-03-08",moTa:"UPS Santak 1250 phát tiếng bíp liên tục, đèn đỏ nhấp nháy.",uuTien:"Khẩn cấp",trangThai:"Chờ xử lý",ghiChuIT:"",ngayXuLy:null},
];

/* ─── STYLES ─── */
const S = {
  app: { display:"flex", height:"100vh", fontFamily:"'Be Vietnam Pro',sans-serif", background:"#f0f2f7", overflow:"hidden" },
  sidebar: (w) => ({ width:w, minWidth:w, background:"#0f172a", display:"flex", flexDirection:"column", flexShrink:0, position:"relative" }),
  logoArea: { padding:"18px 16px 14px", borderBottom:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", gap:10 },
  logoIcon: { width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 },
  logoText: { color:"#fff", fontWeight:700, fontSize:13, lineHeight:1.3 },
  logoSub: { color:"#64748b", fontSize:10 },
  nav: { flex:1, padding:"10px 8px", overflowY:"auto" },
  navLabel: { color:"#475569", fontSize:10.5, fontWeight:700, letterSpacing:"0.8px", padding:"9px 8px 4px", textTransform:"uppercase" },
  navItem: (active) => ({ display:"flex", alignItems:"center", gap:9, padding:"7px 10px", borderRadius:8, color: active?"#a5b4fc":"#94a3b8", background: active?"rgba(99,102,241,0.18)":"transparent", fontWeight: active?600:500, fontSize:14, cursor:"pointer", marginBottom:2, transition:"all .15s" }),
  sideFooter: { padding:"11px 13px", borderTop:"1px solid rgba(255,255,255,0.07)", display:"flex", alignItems:"center", gap:10 },
  avatar: { width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#ec4899)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:12, flexShrink:0 },
  main: { flex:1, display:"flex", flexDirection:"column", overflow:"hidden" },
  topbar: { background:"#fff", borderBottom:"1px solid #e2e8f0", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 },
  content: { flex:1, overflowY:"auto", padding:"20px 22px" },
  card: { background:"#fff", borderRadius:14, border:"1px solid #e2e8f0" },
  badge: (type) => ({ display:"inline-flex", alignItems:"center", padding:"2px 8px", borderRadius:99, fontSize:11.5, fontWeight:700, color: typeColor[type]||"#6b7280", background: typeBg[type]||"#f1f5f9" }),
  statusBadge: (s) => ({ display:"inline-flex", alignItems:"center", padding:"3px 10px", borderRadius:99, fontSize:12, fontWeight:700, color: statusColors[s]||"#6b7280", background: statusBg[s]||"#f1f5f9" }),
  btn: (variant) => ({ padding: variant==="sm"?"5px 11px":"8px 16px", borderRadius:8, border:"none", cursor:"pointer", fontWeight:600, fontSize: variant==="sm"?12.5:14, fontFamily:"inherit" }),
  input: { width:"100%", border:"1.5px solid #e2e8f0", borderRadius:8, padding:"8px 12px", fontSize:14, fontFamily:"inherit", outline:"none", color:"#334155", background:"#fff", boxSizing:"border-box" },
  select: { border:"1.5px solid #e2e8f0", borderRadius:8, padding:"7px 10px", fontSize:13.5, fontFamily:"inherit", outline:"none", color:"#334155", background:"#fff", cursor:"pointer" },
  th: { padding:"9px 13px", textAlign:"left", fontSize:12, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.4px", background:"#f8fafc", borderBottom:"1px solid #e2e8f0", whiteSpace:"nowrap" },
  td: { padding:"10px 13px", fontSize:13.5, color:"#334155", borderBottom:"1px solid #f1f5f9", verticalAlign:"middle" },
};

/* ─── MAIN APP ─── */
export default function App() {
  const [user, setUser] = useState(()=>{
    try { const s=sessionStorage.getItem('qlts_user'); return s?JSON.parse(s):null; } catch{return null;}
  });
  const [page, setPage] = useState(()=>{
    try { return sessionStorage.getItem('qlts_page')||'dashboard'; } catch{return 'dashboard';}
  });
  const gotoPage = (p) => { sessionStorage.setItem('qlts_page',p); setPage(p); };
  const [devicesDeptFilter, setDevicesDeptFilter] = useState("");
  const [devices, setDevices] = useState(RAW_DEVICES);
  const [tickets, setTickets] = useState([]);
  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'tickets'), snap=>{
      setTickets(snap.docs.map(d=>d.data()).sort((a,b)=>a.id>b.id?-1:1));
    });
    return unsub;
  },[]);
  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'devices'), snap=>{
      // Chỉ dùng Firestore nếu có data thật — không ghi đè RAW_DEVICES khi collection rỗng
      if(snap.docs.length > 0) {
        setDevices(snap.docs.map(d=>{ const data=d.data(); return {...data, id: data.id ?? Number(d.id) ?? d.id}; }));
      }
    }, err=>{ console.warn('Firestore devices error, dùng RAW_DEVICES:', err.message); });
    return unsub;
  },[]);
  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'depts'), snap=>{
      if(snap.docs.length > 0) {
        setDepts(snap.docs.map(d=>d.data()).sort((a,b)=>Number(a.id)-Number(b.id)));
      } else {
        setDepts(INIT_DEPTS);
      }
    }, err=>{ console.warn('Firestore depts error, dùng INIT_DEPTS:', err.message); setDepts(INIT_DEPTS); });
    return unsub;
  },[]);
  useEffect(()=>{
    const unsub = onSnapshot(collection(db,'catalog'), snap=>{
      if(snap.docs.length > 0) {
        setCatalog(snap.docs.map(d=>d.data()).sort((a,b)=>Number(a.id)-Number(b.id)));
      } else {
        setCatalog(INIT_CATALOG);
      }
    }, err=>{ console.warn('Firestore catalog error, dùng INIT_CATALOG:', err.message); setCatalog(INIT_CATALOG); });
    return unsub;
  },[]);
  const [repairSubPage, setRepairSubPage] = useState("list");
  const [editingTicket, setEditingTicket] = useState(null);
  const [depts, setDepts] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [notifMinimized, setNotifMinimized] = useState(false);
  const [dismissedIds, setDismissedIds] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sidebarW, setSidebarW] = useState(220);
  const sidebarDragging = useRef(false);

  const startSidebarResize = (e) => {
    e.preventDefault();
    sidebarDragging.current = true;
    const startX = e.clientX, startW = sidebarW;
    const onMove = (ev) => {
      if(!sidebarDragging.current) return;
      const nw = Math.min(320, Math.max(160, startW + ev.clientX - startX));
      setSidebarW(nw);
    };
    const onUp = () => {
      sidebarDragging.current = false;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleLogin = (u) => {
    sessionStorage.setItem('qlts_user', JSON.stringify(u));
    setUser(u);
  };
  const handleLogout = () => {
    sessionStorage.removeItem('qlts_user');
    setUser(null);
  };
  if (!user) return <LoginPage onLogin={handleLogin} />;

  const acceptTicket = (ticketId) => {
    const ngay = new Date().toISOString().split("T")[0];
    updateDoc(doc(db,'tickets',ticketId),{trangThai:"Đang xử lý", ngayXuLy:ngay});
  };

  const dismissTicket = (ticketId) => {
    setDismissedIds(prev=>[...prev, ticketId]);
  };

  const pendingTickets = tickets.filter(t=>
    t.trangThai==="Chờ xử lý" && !dismissedIds.includes(t.id)
  );

  const deptNames = depts.map(d=>d.ten);

  const renderPage = () => {
    switch(page) {
      case "dashboard": return <DashboardPage devices={devices} tickets={tickets} setPage={gotoPage} setRepairSubPage={setRepairSubPage} depts={depts} catalog={catalog} setDevicesDeptFilter={setDevicesDeptFilter}/>;
      case "devices": return <DevicesPage devices={devices} setDevices={setDevices} user={user} deptNames={deptNames} catalog={catalog} defaultDept={devicesDeptFilter}/>;
      case "depts": return <DeptsPage depts={depts} setDepts={setDepts} devices={devices} setDevices={setDevices} user={user} catalog={catalog}/>;
      case "repair": return <RepairPage tickets={tickets} setTickets={setTickets} devices={devices} user={user} sub={repairSubPage} setSub={setRepairSubPage} editingTicket={editingTicket} setEditingTicket={setEditingTicket} deptNames={deptNames}/>;
      case "reports": return <ReportsPage devices={devices} tickets={tickets} depts={depts}/>;
      case "history": return <HistoryPage devices={devices} tickets={tickets} deptNames={deptNames}/>;
      case "settings": return <SettingsPage catalog={catalog} setCatalog={setCatalog} devices={devices} user={user}/>;
      default: return <ComingSoon name={page} />;
    }
  };

  const navItems = [
    { key:"dashboard", icon:"📊", label:"Dashboard" },
    { key:"devices", icon:"🖥️", label:"Thiết Bị" },
    { key:"depts", icon:"🏢", label:"Phòng Ban" },
    { key:"inventory", icon:"🔍", label:"Kiểm Kê" },
    { key:"repair", icon:"🔧", label:"Sửa Chữa" },
    { key:"history", icon:"📜", label:"Lịch Sử" },
    { key:"reports", icon:"📋", label:"Báo Cáo" },
    { key:"users", icon:"👤", label:"Người Dùng" },
    { key:"settings", icon:"⚙️", label:"Cài Đặt" },
  ];

  return (
    <div style={S.app}>
      <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"/>
      <style>{`
        *{box-sizing:border-box;}
        @media(max-width:768px){
          .qlts-sidebar{transform:translateX(-100%);position:fixed!important;z-index:999;height:100vh;transition:transform .25s;}
          .qlts-sidebar.open{transform:translateX(0)!important;}
          .qlts-overlay{display:block!important;}
          .qlts-content{padding:14px!important;}
          .qlts-topbar{padding:0 14px!important;}
          .qlts-grid-4{grid-template-columns:repeat(2,1fr)!important;}
          .qlts-grid-3{grid-template-columns:1fr!important;}
          .qlts-hide-mobile{display:none!important;}
          .qlts-table-wrap{overflow-x:auto;}
          .qlts-notif{right:10px!important;bottom:10px!important;max-width:calc(100vw - 20px)!important;}
        }
        @media(max-width:480px){
          .qlts-grid-4{grid-template-columns:1fr 1fr!important;}
          .qlts-modal{width:calc(100vw - 24px)!important;max-height:90vh;overflow-y:auto;}
        }
        .qlts-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:998;}
        @media(max-width:768px){.qlts-hamburger{display:block!important;}.qlts-hide-desktop{display:block!important;}}
        html,body{margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-track{background:#f1f5f9;}
        ::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:99px;}
      `}</style>
      {/* SIDEBAR */}
      <div style={S.sidebar(sidebarW)} className={`qlts-sidebar${mobileMenu?" open":""}`}>
        <div style={S.logoArea}>
          <div style={S.logoIcon}>🖥️</div>
          <div><div style={S.logoText}>Quản Lý CNTT</div><div style={S.logoSub}>Asset Platform v1.0</div></div>
        </div>
        <nav style={S.nav}>
          <div style={S.navLabel}>Tổng quan</div>
          {navItems.slice(0,3).map(n => <NavItem key={n.key} item={n} active={page===n.key} onClick={()=>{setPage(n.key); if(n.key==="repair") setRepairSubPage("list");}}/>)}
          <div style={S.navLabel}>Nghiệp vụ</div>
          {navItems.slice(3,7).map(n => <NavItem key={n.key} item={n} active={page===n.key} onClick={()=>{setPage(n.key); if(n.key==="repair") setRepairSubPage("list");}}
            badge={n.key==="repair" ? tickets.filter(t=>t.trangThai==="Chờ xử lý").length : null}
          />)}
          <div style={S.navLabel}>Hệ thống</div>
          {navItems.slice(7).map(n => <NavItem key={n.key} item={n} active={page===n.key} onClick={()=>setPage(n.key)}/>)}
        </nav>
        <div style={S.sideFooter}>
          <div style={S.avatar}>{user.name.split(" ").slice(-1)[0].charAt(0)}</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{color:"#e2e8f0",fontSize:12,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name}</div>
            <div style={{color:"#64748b",fontSize:10}}>{user.role==="admin"?"Quản trị viên":"Người dùng"}</div>
          </div>
          <span style={{color:"#64748b",cursor:"pointer",fontSize:16}} onClick={handleLogout}>⏻</span>
        </div>
      </div>
      {/* RESIZE HANDLE */}
      <div className="qlts-hide-mobile"
        onMouseDown={startSidebarResize}
        style={{
          width:6, flexShrink:0, cursor:"col-resize", position:"relative",
          background:"transparent", transition:"background .2s", zIndex:10,
          display:"flex", alignItems:"center", justifyContent:"center",
        }}
        onMouseEnter={e=>{e.currentTarget.querySelector('.rh-bar').style.background="#6366f1"; e.currentTarget.querySelector('.rh-bar').style.opacity="1";}}
        onMouseLeave={e=>{e.currentTarget.querySelector('.rh-bar').style.background="#cbd5e1"; e.currentTarget.querySelector('.rh-bar').style.opacity="0.4";}}>
        <div className="rh-bar" style={{
          width:3, height:40, borderRadius:99,
          background:"#cbd5e1", opacity:0.4, transition:"all .2s",
          pointerEvents:"none",
        }}/>
      </div>
      <div className="qlts-overlay" onClick={()=>setMobileMenu(false)}/>
      {/* TICKET NOTIFICATION HUB — luôn hiển thị khi có ticket chờ */}
      {user.role==="admin" && (
        <TicketNotificationHub
          tickets={pendingTickets}
          minimized={notifMinimized}
          onMinimize={()=>setNotifMinimized(true)}
          onExpand={()=>setNotifMinimized(false)}
          onAccept={acceptTicket}
          onDismiss={dismissTicket}
          onNavigate={()=>{ gotoPage("repair"); setRepairSubPage("list"); setNotifMinimized(true); }}
        />
      )}
      {/* MAIN */}
      <div style={S.main} className="qlts-main">
        <div style={S.topbar} className="qlts-topbar"><button onClick={()=>setMobileMenu(v=>!v)} style={{display:"none",background:"none",border:"none",fontSize:22,cursor:"pointer",marginRight:8,padding:0,color:"#334155"}} className="qlts-hamburger qlts-hide-desktop">☰</button>
          <div style={{display:"flex",alignItems:"baseline",gap:6}}>
            <span style={{fontSize:11,color:"#94a3b8"}}>ANALYTICS /</span>
            <span style={{fontSize:17,fontWeight:800,color:"#0f172a"}}>
              {page==="dashboard"?"Báo Cáo Thống Kê":page==="devices"?"Quản Lý Thiết Bị":page==="depts"?"Quản Lý Phòng Ban":page==="depts"?"Quản Lý Phòng Ban":page==="repair"?"Sửa Chữa & Bảo Trì":page==="reports"?"Báo Cáo":page==="settings"?"Cài Đặt Hệ Thống":"Tính năng"}
            </span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <span style={{fontSize:12,color:"#64748b",background:"#f1f5f9",padding:"6px 12px",borderRadius:8}}>🗓 {new Date().toLocaleDateString("vi-VN")}</span>
            {page==="repair" && (
              <button style={{...S.btn(), background:"#6366f1",color:"#fff"}} onClick={()=>{gotoPage("repair");setRepairSubPage("new");setEditingTicket(null);}}>
                + Tạo phiếu sửa chữa
              </button>
            )}
          </div>
        </div>
        <div style={S.content} className="qlts-content">{renderPage()}</div>
      </div>
    </div>
  );
}

function NavItem({item,active,onClick,badge}) {
  const [hover,setHover]=useState(false);
  return (
    <div style={{...S.navItem(active), background:active?"rgba(99,102,241,0.18)":hover?"rgba(255,255,255,0.05)":"transparent"}}
      onClick={onClick} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
      <span style={{fontSize:15,width:18,textAlign:"center"}}>{item.icon}</span>
      <span style={{flex:1}}>{item.label}</span>
      {badge>0 && <span style={{background:"#ef4444",color:"#fff",borderRadius:99,fontSize:10,fontWeight:800,padding:"1px 6px"}}>{badge}</span>}
    </div>
  );
}

/* ─── LOGIN ─── */
function LoginPage({onLogin}) {
  const [u,setU]=useState(""); const [p,setP]=useState(""); const [err,setErr]=useState("");
  const handle=()=>{
    const found=USERS.find(x=>x.username===u&&x.password===p);
    if(found) onLogin(found); else setErr("Tên đăng nhập hoặc mật khẩu không đúng.");
  };
  return (
    <div style={{display:"flex",height:"100vh",background:"linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%)",alignItems:"center",justifyContent:"center",fontFamily:"'Be Vietnam Pro',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"/>
      <style>{`
        *{box-sizing:border-box;}
        @media(max-width:768px){
          .qlts-sidebar{transform:translateX(-100%);position:fixed!important;z-index:999;height:100vh;transition:transform .25s;}
          .qlts-sidebar.open{transform:translateX(0)!important;}
          .qlts-overlay{display:block!important;}
          .qlts-content{padding:14px!important;}
          .qlts-topbar{padding:0 14px!important;}
          .qlts-grid-4{grid-template-columns:repeat(2,1fr)!important;}
          .qlts-grid-3{grid-template-columns:1fr!important;}
          .qlts-hide-mobile{display:none!important;}
          .qlts-table-wrap{overflow-x:auto;}
          .qlts-notif{right:10px!important;bottom:10px!important;max-width:calc(100vw - 20px)!important;}
        }
        @media(max-width:480px){
          .qlts-grid-4{grid-template-columns:1fr 1fr!important;}
          .qlts-modal{width:calc(100vw - 24px)!important;max-height:90vh;overflow-y:auto;}
        }
        .qlts-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:998;}
        @media(max-width:768px){.qlts-hamburger{display:block!important;}.qlts-hide-desktop{display:block!important;}}
        html,body{margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-track{background:#f1f5f9;}
        ::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:99px;}
      `}</style>
      <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,background:"radial-gradient(circle at 30% 50%, rgba(99,102,241,0.15) 0%, transparent 60%), radial-gradient(circle at 70% 20%, rgba(139,92,246,0.12) 0%, transparent 50%)"}}/>
      <div style={{background:"rgba(255,255,255,0.04)",backdropFilter:"blur(24px)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:20,padding:"40px 44px",width:380,position:"relative"}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{width:60,height:60,borderRadius:16,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,margin:"0 auto 16px"}}>🖥️</div>
          <div style={{color:"#fff",fontWeight:800,fontSize:20}}>Quản Lý Tài Sản CNTT</div>
          <div style={{color:"#94a3b8",fontSize:12,marginTop:4}}>Đăng nhập để tiếp tục</div>
        </div>
        <div style={{marginBottom:14}}>
          <div style={{color:"#94a3b8",fontSize:11,fontWeight:600,marginBottom:5,letterSpacing:"0.5px"}}>TÊN ĐĂNG NHẬP</div>
          <input style={{...S.input,background:"rgba(255,255,255,0.07)",color:"#e2e8f0",border:"1px solid rgba(255,255,255,0.12)"}} value={u} onChange={e=>setU(e.target.value)} placeholder="admin / ketoan / tckh" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </div>
        <div style={{marginBottom:20}}>
          <div style={{color:"#94a3b8",fontSize:11,fontWeight:600,marginBottom:5,letterSpacing:"0.5px"}}>MẬT KHẨU</div>
          <input type="password" style={{...S.input,background:"rgba(255,255,255,0.07)",color:"#e2e8f0",border:"1px solid rgba(255,255,255,0.12)"}} value={p} onChange={e=>setP(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </div>
        {err && <div style={{color:"#f87171",fontSize:12,marginBottom:12,textAlign:"center"}}>{err}</div>}
        <button onClick={handle} style={{width:"100%",padding:"12px",background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",border:"none",borderRadius:10,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"inherit"}}>Đăng nhập</button>
        <div style={{marginTop:20,background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"12px 14px"}}>
          <div style={{color:"#64748b",fontSize:11,fontWeight:600,marginBottom:6}}>TÀI KHOẢN DEMO</div>
          {USERS.map(u=><div key={u.username} style={{color:"#94a3b8",fontSize:11,marginBottom:2}}>
            <span style={{color:"#a5b4fc",fontWeight:600}}>{u.username}</span> / {u.password} — {u.name}
          </div>)}
        </div>
      </div>
    </div>
  );
}

/* ─── DASHBOARD ─── */
function DashboardPage({devices,tickets,setPage,setRepairSubPage,depts,catalog,setDevicesDeptFilter}) {
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const byDept=(depts||[]).map(d=>({dept:d.ten,loai:d.loai||"",count:devices.filter(x=>x.phongBan===d.ten).length})).sort((a,b)=>b.count-a.count);
  const byType=(catalog||[]).map(c=>({code:c.prefix,label:c.ten,count:devices.filter(d=>d.ma.startsWith(c.prefix)).length})).sort((a,b)=>b.count-a.count);
  const pending=tickets.filter(t=>t.trangThai==="Chờ xử lý");
  const recentTickets=[...tickets].sort((a,b)=>b.ngayGui>a.ngayGui?1:-1).slice(0,5);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:18}}>

      {/* ── HERO STATS ── */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
        {[
          {icon:"🏢",label:"Cơ cấu phòng ban",val:depts.length,sub:"Phòng ban / Khoa",grad:"linear-gradient(135deg,#6366f1,#8b5cf6)",nav:()=>setShowDeptModal(true)},
          {icon:"🖥️",label:"Tổng số thiết bị",val:devices.length,sub:"Đang quản lý tập trung",grad:"linear-gradient(135deg,#10b981,#059669)",nav:()=>setPage("devices")},
          {icon:"🔧",label:"Phiếu sửa chữa",val:tickets.length,sub:`${pending.length} chờ xử lý`,grad:"linear-gradient(135deg,#f59e0b,#f97316)",nav:()=>setShowPendingModal(true)},
        ].map((s,i)=>(
          <div key={i} onClick={s.nav} style={{borderRadius:16,background:s.grad,padding:"22px 24px",cursor:"pointer",position:"relative",overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,0.12)",transition:"transform .15s, box-shadow .15s"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.18)";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.12)";}}>
            <div style={{position:"absolute",right:-10,top:-10,fontSize:60,opacity:0.15}}>{s.icon}</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.75)",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.6px",marginBottom:6}}>{s.label}</div>
            <div style={{fontSize:36,fontWeight:900,color:"#fff",lineHeight:1,marginBottom:4}}>{s.val}</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.7)"}}>{s.sub}</div>
            <div style={{marginTop:12,fontSize:11,color:"rgba(255,255,255,0.6)",display:"flex",alignItems:"center",gap:4}}>Xem chi tiết →</div>
          </div>
        ))}
      </div>

      {/* ── MAIN PANELS ── */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        {/* Top phòng ban */}
        <div style={{...S.card,padding:0,overflow:"hidden"}}>
          <div style={{padding:"16px 20px",borderBottom:"1px solid #f1f5f9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>🏆 Top Phòng Ban</div>
              <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>Theo số thiết bị</div>
            </div>
            <button onClick={()=>setShowDeptModal(true)} style={{...S.btn("sm"),background:"#eef2ff",color:"#6366f1",fontWeight:700}}>Tất cả →</button>
          </div>
          <div style={{padding:"8px 20px 16px"}}>
            {byDept.slice(0,6).map((d,i)=>{
              const colors=["#6366f1","#8b5cf6","#3b82f6","#10b981","#f59e0b","#ef4444"];
              const col=colors[i%colors.length];
              return (
                <div key={d.dept} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:i<5?"1px solid #f8fafc":"none"}}>
                  <div style={{width:24,height:24,borderRadius:7,background:i===0?"linear-gradient(135deg,#fbbf24,#f59e0b)":"#f1f5f9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:i===0?"#fff":"#94a3b8",flexShrink:0}}>#{i+1}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:12.5,fontWeight:600,color:"#0f172a",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.dept}</div>
                    <div style={{height:4,background:"#f1f5f9",borderRadius:99,marginTop:4}}>
                      <div style={{height:"100%",background:col,borderRadius:99,width:`${byDept[0].count>0?d.count/byDept[0].count*100:0}%`,transition:"width .5s ease"}}/>
                    </div>
                  </div>
                  <div style={{fontSize:14,fontWeight:800,color:col,minWidth:28,textAlign:"right"}}>{d.count}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Phân loại thiết bị */}
        <div style={{...S.card,padding:0,overflow:"hidden"}}>
          <div style={{padding:"16px 20px",borderBottom:"1px solid #f1f5f9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>📊 Phân Loại Thiết Bị</div>
              <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>Theo danh mục</div>
            </div>
            <button onClick={()=>setPage("devices")} style={{...S.btn("sm"),background:"#f0fdf4",color:"#10b981",fontWeight:700}}>Thiết bị →</button>
          </div>
          <div style={{padding:"8px 20px 16px"}}>
            {byType.map((t,i)=>{
              const maxCount=byType.find(x=>x.count>0)?.count||1;
              const isEmpty=t.count===0;
              return(
              <div key={t.code+i} style={{marginBottom:10,opacity:isEmpty?0.45:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                  <span style={{fontSize:12,fontWeight:600,color:isEmpty?"#94a3b8":"#334155",display:"flex",alignItems:"center",gap:6}}>
                    <span style={{...S.badge(t.code)}}>{t.code}</span>{t.label}
                    {isEmpty&&<span style={{fontSize:10,color:"#f59e0b",fontWeight:700}}>· chưa có</span>}
                  </span>
                  <span style={{fontSize:13,fontWeight:800,color:isEmpty?"#cbd5e1":typeColor[t.code]||"#6366f1"}}>{t.count}</span>
                </div>
                <div style={{height:5,background:"#f1f5f9",borderRadius:99,overflow:"hidden"}}>
                  <div style={{height:"100%",background:isEmpty?"#e2e8f0":typeColor[t.code]||"#6366f1",borderRadius:99,width:`${isEmpty?6:t.count/maxCount*100}%`,transition:"width .5s ease"}}/>
                </div>
              </div>
            );})}
          </div>
        </div>
      </div>

      {/* ── PHIẾU GẦN ĐÂY ── */}
      <div style={{...S.card,overflow:"hidden"}}>
        <div style={{padding:"16px 20px",borderBottom:"1px solid #f1f5f9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>🔧 Phiếu Sửa Chữa Gần Đây</div>
            <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>{tickets.length} phiếu tổng · hiển thị mới nhất</div>
          </div>
          <button style={{...S.btn("sm"),background:"#fff7ed",color:"#f59e0b",fontWeight:700}} onClick={()=>{setPage("repair");setRepairSubPage("list");}}>Xem tất cả →</button>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Mã phiếu","Tiêu đề","Phòng ban","Ưu tiên","Trạng thái","Ngày gửi"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr></thead>
            <tbody>
              {recentTickets.map(t=>(
                <tr key={t.id} onMouseEnter={e=>e.currentTarget.style.background="#fafbff"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                  <td style={S.td}><code style={{fontSize:11,background:"#f1f5f9",padding:"2px 7px",borderRadius:5,fontWeight:700,color:"#334155"}}>{t.id}</code></td>
                  <td style={{...S.td,maxWidth:200,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500}}>{t.tieuDe}</td>
                  <td style={S.td}>{t.phongBan}</td>
                  <td style={S.td}><span style={{fontSize:11,fontWeight:700,color:priorityColor[t.uuTien]||"#64748b"}}>{t.uuTien}</span></td>
                  <td style={S.td}><span style={S.statusBadge(t.trangThai)}>{t.trangThai}</span></td>
                  <td style={{...S.td,color:"#94a3b8",fontSize:12}}>{t.ngayGui}</td>
                </tr>
              ))}
              {tickets.length===0&&<tr><td colSpan={6} style={{...S.td,textAlign:"center",color:"#94a3b8",padding:32}}>Chưa có phiếu sửa chữa nào</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── MODAL: CƠ CẤU PHÒNG BAN ── */}
      {showDeptModal && (
        <div onClick={()=>setShowDeptModal(false)} style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.65)",backdropFilter:"blur(6px)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,width:"100%",maxWidth:720,maxHeight:"85vh",display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 30px 80px rgba(0,0,0,0.3)"}}>
            <div style={{background:"linear-gradient(135deg,#6366f1,#8b5cf6)",padding:"22px 28px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
              <div>
                <div style={{color:"#fff",fontWeight:800,fontSize:18}}>🏢 Cơ Cấu Phòng Ban</div>
                <div style={{color:"rgba(255,255,255,0.7)",fontSize:12,marginTop:3}}>{depts.length} đơn vị · {devices.length} thiết bị tổng cộng</div>
              </div>
              <button onClick={()=>setShowDeptModal(false)} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,fontSize:18,cursor:"pointer",color:"#fff"}}>✕</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",borderBottom:"1px solid #e2e8f0",flexShrink:0}}>
              {[
                {label:"Khoa lâm sàng",val:depts.filter(d=>(d.loai||"").includes("lâm sàng")).length,color:"#10b981",bg:"#f0fdf4"},
                {label:"Phòng chức năng",val:depts.filter(d=>(d.loai||"").includes("chức năng")||(d.loai||"").includes("lãnh đạo")).length,color:"#3b82f6",bg:"#eff6ff"},
                {label:"Đơn vị khác",val:depts.filter(d=>!(d.loai||"").includes("lâm sàng")&&!(d.loai||"").includes("chức năng")&&!(d.loai||"").includes("lãnh đạo")).length,color:"#f59e0b",bg:"#fffbeb"},
              ].map((s,i)=>(
                <div key={i} style={{padding:"14px 20px",background:s.bg,borderRight:i<2?"1px solid #e2e8f0":"none",textAlign:"center"}}>
                  <div style={{fontSize:24,fontWeight:800,color:s.color}}>{s.val}</div>
                  <div style={{fontSize:11,color:"#64748b",fontWeight:600}}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{overflowY:"auto",padding:"16px 20px",flex:1}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                {byDept.map((d,i)=>{
                  const colors=["#6366f1","#8b5cf6","#3b82f6","#10b981","#f59e0b","#ef4444","#ec4899","#14b8a6","#f97316","#84cc16","#06b6d4","#a855f7","#e11d48","#0ea5e9"];
                  const col=colors[i%colors.length];
                  const pct=devices.length>0?Math.round(d.count/devices.length*100):0;
                  return (
                    <div key={d.dept} style={{background:"#f8fafc",borderRadius:12,padding:"14px 16px",border:"1px solid #e2e8f0",cursor:"pointer",transition:"all .15s"}}
                      onClick={()=>{setDevicesDeptFilter(d.dept);setShowDeptModal(false);setPage("devices");}}
                      onMouseEnter={e=>e.currentTarget.style.background="#eff6ff"}
                      onMouseLeave={e=>e.currentTarget.style.background="#f8fafc"}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                        <div>
                          <div style={{fontWeight:700,fontSize:13,color:"#0f172a"}}>{d.dept}</div>
                          <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>{d.loai||"Đơn vị"}</div>
                        </div>
                        <div style={{background:col,color:"#fff",fontWeight:800,fontSize:15,borderRadius:10,padding:"3px 11px"}}>{d.count}</div>
                      </div>
                      <div style={{background:"#e2e8f0",borderRadius:99,height:4,overflow:"hidden"}}>
                        <div style={{width:`${pct}%`,height:"100%",background:col,borderRadius:99}}/>
                      </div>
                      <div style={{fontSize:10,color:"#94a3b8",marginTop:3,textAlign:"right"}}>{pct}% tổng</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{padding:"14px 24px",borderTop:"1px solid #e2e8f0",display:"flex",justifyContent:"flex-end",gap:10,flexShrink:0}}>
              <button onClick={()=>{setShowDeptModal(false);setPage("depts");}} style={{...S.btn(),background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff"}}>Quản lý phòng ban →</button>
              <button onClick={()=>setShowDeptModal(false)} style={{...S.btn(),background:"#f1f5f9",color:"#64748b"}}>Đóng</button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: PHIẾU CHỜ XỬ LÝ ── */}
      {showPendingModal && (
        <div onClick={()=>setShowPendingModal(false)} style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.65)",backdropFilter:"blur(6px)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,width:"100%",maxWidth:700,maxHeight:"80vh",display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 30px 80px rgba(0,0,0,0.3)"}}>
            <div style={{background:"linear-gradient(135deg,#f59e0b,#f97316)",padding:"22px 28px",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
              <div>
                <div style={{color:"#fff",fontWeight:800,fontSize:18}}>⏳ Phiếu Chờ Xử Lý</div>
                <div style={{color:"rgba(255,255,255,0.8)",fontSize:12,marginTop:3}}>{pending.length} phiếu chưa được tiếp nhận</div>
              </div>
              <button onClick={()=>setShowPendingModal(false)} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:10,width:36,height:36,fontSize:18,cursor:"pointer",color:"#fff"}}>✕</button>
            </div>
            <div style={{overflowY:"auto",flex:1}}>
              {pending.length===0 ? (
                <div style={{padding:60,textAlign:"center",color:"#94a3b8"}}>
                  <div style={{fontSize:48,marginBottom:12}}>✅</div>
                  <div style={{fontSize:16,fontWeight:700,color:"#0f172a"}}>Không có phiếu nào chờ xử lý</div>
                  <div style={{fontSize:13,marginTop:6}}>Tất cả yêu cầu đã được tiếp nhận</div>
                </div>
              ) : (
                <div style={{padding:"16px 20px",display:"flex",flexDirection:"column",gap:12}}>
                  {pending.map(t=>(
                    <div key={t.id} style={{background:"#fffbeb",borderRadius:14,padding:"16px 18px",border:"1.5px solid #fde68a",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                          <code style={{fontSize:11,background:"#fef3c7",padding:"2px 8px",borderRadius:6,fontWeight:800,color:"#92400e"}}>{t.id}</code>
                          <span style={{fontSize:11,fontWeight:700,color:priorityColor[t.uuTien]||"#64748b",background:"#f1f5f9",padding:"2px 8px",borderRadius:6}}>{t.uuTien}</span>
                        </div>
                        <div style={{fontSize:14,fontWeight:700,color:"#0f172a",marginBottom:4}}>{t.tieuDe}</div>
                        <div style={{display:"flex",gap:16,fontSize:12,color:"#94a3b8"}}>
                          <span>🏢 {t.phongBan}</span>
                          <span>📅 {t.ngayGui}</span>
                          {t.moTa&&<span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:200}}>📝 {t.moTa}</span>}
                        </div>
                      </div>
                      <span style={S.statusBadge(t.trangThai)}>{t.trangThai}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{padding:"14px 24px",borderTop:"1px solid #e2e8f0",display:"flex",justifyContent:"flex-end",gap:10,flexShrink:0}}>
              <button onClick={()=>{setShowPendingModal(false);setPage("repair");setRepairSubPage("list");}} style={{...S.btn(),background:"linear-gradient(135deg,#f59e0b,#f97316)",color:"#fff"}}>Mở trang Sửa Chữa →</button>
              <button onClick={()=>setShowPendingModal(false)} style={{...S.btn(),background:"#f1f5f9",color:"#64748b"}}>Đóng</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
/* ─── DEVICES PAGE ─── */
function DevicesPage({devices,setDevices,user,deptNames,catalog,defaultDept}) {
  const [search,setSearch]=useState("");
  const [filterDept,setFilterDept]=useState(defaultDept||"");
  const [filterType,setFilterType]=useState("");
  const [page,setPage]=useState(1);
  const [modal,setModal]=useState(null);
  const PER=20;

  // ── SORT ──
  const COLS = ["stt","ma","ten","nhanHieu","serial","nam","phongBan","nguoiDung","ghiChu","action"];
  const [sortCol,setSortCol] = useState(null);
  const [sortDir,setSortDir] = useState("asc");
  const handleSort = (col) => {
    if(col==="stt"||col==="action") return;
    if(sortCol===col) setSortDir(d=>d==="asc"?"desc":"asc");
    else { setSortCol(col); setSortDir("asc"); }
    setPage(1);
  };

  // ── COLUMN RESIZE ──
  const COL_DEFAULTS = {stt:52,ma:90,ten:180,nhanHieu:120,serial:130,nam:72,phongBan:130,nguoiDung:120,ghiChu:150,action:110};
  const [colWidths,setColWidths] = useState(COL_DEFAULTS);
  const resizing = useRef(null);
  const startResize = (e, col) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startW = colWidths[col];
    resizing.current = col;
    const onMove = (ev) => {
      const diff = ev.clientX - startX;
      setColWidths(prev=>({...prev,[col]:Math.max(40,startW+diff)}));
    };
    const onUp = () => {
      resizing.current = null;
      window.removeEventListener("mousemove",onMove);
      window.removeEventListener("mouseup",onUp);
    };
    window.addEventListener("mousemove",onMove);
    window.addEventListener("mouseup",onUp);
  };

  const filtered=useMemo(()=>devices.filter(d=>{
    if(filterDept && d.phongBan!==filterDept) return false;
    if(filterType && !d.ma.startsWith(filterType)) return false;
    if(search){const q=search.toLowerCase(); return d.ten.toLowerCase().includes(q)||d.ma.toLowerCase().includes(q)||d.serial.toLowerCase().includes(q)||d.nhanHieu.toLowerCase().includes(q)||d.nguoiDung.toLowerCase().includes(q);}
    return true;
  }),[devices,search,filterDept,filterType]);

  const sorted = useMemo(()=>{
    if(!sortCol) return filtered;
    return [...filtered].sort((a,b)=>{
      let va=a[sortCol]??"", vb=b[sortCol]??"";
      if(sortCol==="nam"){ va=Number(va)||0; vb=Number(vb)||0; }
      else { va=String(va).toLowerCase(); vb=String(vb).toLowerCase(); }
      if(va<vb) return sortDir==="asc"?-1:1;
      if(va>vb) return sortDir==="asc"?1:-1;
      return 0;
    });
  },[filtered,sortCol,sortDir]);

  const pages=Math.ceil(sorted.length/PER);
  const paged=sorted.slice((page-1)*PER,page*PER);

  const save=(dev)=>{
    const id = modal.mode==="add" ? Date.now() : dev.id;
    const clean = Object.fromEntries(Object.entries({...dev,id}).map(([k,v])=>[k,v??'']));
    setDoc(doc(db,'devices',String(id)), clean);
    setModal(null);
  };
  const del=(id)=>{if(window.confirm("Xác nhận xóa thiết bị này?")) deleteDoc(doc(db,'devices',String(id)));};

  const HEADERS = [
    {key:"stt",   label:"STT"},
    {key:"ma",    label:"Mã QL"},
    {key:"ten",   label:"Tên thiết bị"},
    {key:"nhanHieu", label:"Nhãn hiệu"},
    {key:"serial",label:"Serial"},
    {key:"nam",   label:"Năm SD"},
    {key:"phongBan",label:"Phòng ban"},
    {key:"nguoiDung",label:"Người dùng"},
    {key:"ghiChu",label:"Ghi chú"},
    {key:"action",label:"Thao tác"},
  ];

  const thStyle = (col) => ({
    ...S.th,
    position:"relative",
    userSelect:"none",
    width:colWidths[col],
    minWidth:colWidths[col],
    maxWidth:colWidths[col],
    cursor:(col==="stt"||col==="action")?"default":"pointer",
    whiteSpace:"nowrap",
    overflow:"hidden",
    background: sortCol===col ? "#e8eaff" : "#f8fafc",
  });

  const SortIcon = ({col}) => {
    if(col==="stt"||col==="action") return null;
    if(sortCol!==col) return <span style={{opacity:0.25,marginLeft:4,fontSize:10}}>⇅</span>;
    return <span style={{marginLeft:4,fontSize:11,color:"#6366f1"}}>{sortDir==="asc"?"▲":"▼"}</span>;
  };

  return (
    <div>
      {/* FILTER */}
      <div style={{...S.card,padding:"14px 16px",marginBottom:16,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
        <input style={{...S.input,flex:1,minWidth:200}} placeholder="🔍 Tìm theo tên, mã QL, serial, người dùng..." value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/>
        <select style={S.select} value={filterDept} onChange={e=>{setFilterDept(e.target.value);setPage(1);}}>
          <option value="">Tất cả phòng ban</option>
          {(deptNames||PHONG_BANS).map(d=><option key={d}>{d}</option>)}
        </select>
        <select style={S.select} value={filterType} onChange={e=>{setFilterType(e.target.value);setPage(1);}}>
          <option value="">Tất cả loại</option>
          {(catalog||[]).map(c=><option key={c.prefix} value={c.prefix}>{c.prefix} – {c.ten}</option>)}
        </select>
        <div style={{fontSize:12,color:"#94a3b8",whiteSpace:"nowrap"}}>{filtered.length} thiết bị</div>
        {user.role==="admin" && <button style={{...S.btn(),background:"#6366f1",color:"#fff",whiteSpace:"nowrap"}} onClick={()=>setModal({mode:"add",device:{ma:"",ten:"",nhanHieu:"",serial:"",nam:"",nguoiDung:"",cauHinh:"",ghiChu:"",phongBan:deptNames[0]||""}})}>+ Thêm thiết bị</button>}
      </div>

      {/* TABLE */}
      <div style={{...S.card,overflow:"hidden"}}>
        <div style={{overflowX:"auto"}}>
          <table style={{borderCollapse:"collapse",tableLayout:"fixed",width:Object.values(colWidths).reduce((a,b)=>a+b,0)}}>
            <colgroup>{HEADERS.map(h=><col key={h.key} style={{width:colWidths[h.key]}}/>)}</colgroup>
            <thead>
              <tr>
                {HEADERS.map(h=>(
                  <th key={h.key} style={thStyle(h.key)} onClick={()=>handleSort(h.key)}>
                    <span style={{display:"flex",alignItems:"center",justifyContent:h.key==="action"?"center":"flex-start",gap:2,overflow:"hidden",textOverflow:"ellipsis"}}>
                      {h.label}<SortIcon col={h.key}/>
                    </span>
                    {h.key!=="action" && (
                      <div
                        onMouseDown={e=>startResize(e,h.key)}
                        onClick={e=>e.stopPropagation()}
                        style={{position:"absolute",right:0,top:0,bottom:0,width:6,cursor:"col-resize",zIndex:10,background:"transparent",borderRight:"2px solid transparent",transition:"border-color .15s"}}
                        onMouseEnter={e=>e.currentTarget.style.borderRightColor="#6366f1"}
                        onMouseLeave={e=>e.currentTarget.style.borderRightColor="transparent"}
                      />
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((d,i)=>(
                <tr key={d.id} onMouseEnter={e=>e.currentTarget.style.background="#fafbff"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                  <td style={{...S.td,color:"#94a3b8",fontSize:12,textAlign:"center"}}>{(page-1)*PER+i+1}</td>
                  <td style={{...S.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}><code style={{fontSize:11,background:"#f1f5f9",padding:"2px 6px",borderRadius:4,fontWeight:700,color:"#334155"}}>{d.ma}</code></td>
                  <td style={{...S.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.ten}>{d.ten}</td>
                  <td style={{...S.td,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.nhanHieu||<span style={{color:"#d1d5db",fontStyle:"italic"}}>—</span>}</td>
                  <td style={{...S.td,fontSize:11,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.serial}>{d.serial||<span style={{color:"#fca5a5",fontStyle:"italic"}}>Chưa có</span>}</td>
                  <td style={{...S.td,textAlign:"center"}}>{d.nam||<span style={{color:"#d1d5db",fontStyle:"italic"}}>—</span>}</td>
                  <td style={{...S.td,fontSize:11.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.phongBan}>{d.phongBan}</td>
                  <td style={{...S.td,fontSize:11.5,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.nguoiDung||"—"}</td>
                  <td style={{...S.td,fontSize:11,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.ghiChu||""}>{d.ghiChu||<span style={{color:"#d1d5db"}}>—</span>}</td>
                  <td style={{...S.td,textAlign:"center"}}>
                    <div style={{display:"flex",gap:6,justifyContent:"center"}}>
                      <button style={{...S.btn("sm"),background:"#eff6ff",color:"#3b82f6"}} onClick={()=>setModal({mode:"edit",device:{...d}})}>✏️ Sửa</button>
                      {user.role==="admin"&&<button style={{...S.btn("sm"),background:"#fef2f2",color:"#ef4444"}} onClick={()=>del(d.id)}>🗑️</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* PAGINATION */}
        <div style={{padding:"12px 16px",borderTop:"1px solid #f1f5f9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:12,color:"#94a3b8"}}>Hiển thị {(page-1)*PER+1}–{Math.min(page*PER,sorted.length)} / {sorted.length}</span>
          <div style={{display:"flex",gap:5}}>
            {Array.from({length:Math.min(pages,7)},(_,i)=>{
              const p=i+1;
              return <button key={p} onClick={()=>setPage(p)} style={{width:30,height:28,borderRadius:6,border:"none",fontWeight:700,fontSize:12,cursor:"pointer",background:page===p?"#6366f1":"#f1f5f9",color:page===p?"#fff":"#64748b"}}>{p}</button>;
            })}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modal && <DeviceModal mode={modal.mode} device={modal.device} onSave={save} onClose={()=>setModal(null)} deptNames={deptNames} allDevices={devices} catalog={catalog||INIT_CATALOG}/>}
    </div>
  );
}

// Danh sách tên thiết bị → tiền tố mã quản lý
const INIT_CATALOG = [
  {id:1, ten:"Máy tính để bàn",   prefix:"MT", moTa:"PC, Desktop"},
  {id:2, ten:"Màn hình máy tính", prefix:"MT", moTa:"Monitor"},
  {id:3, ten:"Máy tính xách tay", prefix:"LT", moTa:"Laptop, Notebook"},
  {id:4, ten:"Máy in",            prefix:"MI", moTa:"Printer"},
  {id:5, ten:"Máy chủ",           prefix:"SV", moTa:"Server"},
  {id:6, ten:"Lưu điện (UPS)",    prefix:"US", moTa:"UPS, Bộ lưu điện"},
  {id:7, ten:"Máy quét mã vạch",  prefix:"BC", moTa:"Barcode Scanner"},
  {id:8, ten:"Máy tính bảng",     prefix:"IP", moTa:"Tablet, iPad"},
  {id:9, ten:"Máy Photocopy",     prefix:"PH", moTa:"Photocopy, Máy sao chụp"},
  {id:10,ten:"Máy Scan",          prefix:"SC", moTa:"Scanner, Máy quét"},
];

function genNextMa(prefix, allDevices) {
  const used = allDevices
    .map(d => d.ma)
    .filter(ma => ma.startsWith(prefix))
    .map(ma => parseInt(ma.replace(prefix,""),10))
    .filter(n => !isNaN(n));
  const next = used.length > 0 ? Math.max(...used) + 1 : 1;
  return prefix + String(next).padStart(3,"0");
}

function DeviceModal({mode,device,onSave,onClose,deptNames,allDevices,catalog}) {
  const deviceCatalog = (catalog && catalog.length > 0) ? catalog : [];
  const isAdd = mode==="add";

  const initLoai = () => {
    if(!device) return "";
    const match = deviceCatalog.find(x=>x.ten===(device.ten||""));
    return match ? match.ten : "";
  };
  const initTenCuThe = () => {
    if(!device) return "";
    const match = deviceCatalog.find(x=>x.ten===(device.ten||""));
    return match ? (device.tenCuThe||"") : (device.ten||"");
  };

  const [form, setForm] = useState({...device, loai: initLoai(), tenCuThe: initTenCuThe()});
  const f=(k,v)=>setForm(p=>({...p,[k]:v}));

  // ── GỢI Ý MÃ STATE ──
  const [maHint, setMaHint] = useState(null); // {suggestedMa, prefix, loai}

  const handleSelectLoai = (loai) => {
    const entry = deviceCatalog.find(x=>x.ten===loai);
    if(!entry) { setForm(p=>({...p, loai, ten:loai})); return; }
    const suggestedMa = genNextMa(entry.prefix, allDevices||[]);
    if(isAdd) {
      // Thêm mới: tự điền mã, không hỏi
      setForm(p=>({...p, loai, ten:loai, ma:suggestedMa}));
    } else {
      // Chỉnh sửa: hiện popup gợi ý
      setForm(p=>({...p, loai, ten:loai}));
      setMaHint({suggestedMa, prefix:entry.prefix, loai});
    }
  };

  const acceptSuggestedMa = () => {
    if(maHint) { f("ma", maHint.suggestedMa); setMaHint(null); }
  };

  // Validate prefix match
  const selectedEntry = deviceCatalog.find(x=>x.ten===form.loai);
  const prefix = selectedEntry?.prefix || null;
  const maIsAuto = isAdd && !!prefix;
  const maPrefixMismatch = prefix && form.ma && !form.ma.toUpperCase().startsWith(prefix.toUpperCase());
  // Trùng mã: bỏ qua chính thiết bị đang sửa
  const maDuplicate = form.ma?.trim()
    ? (allDevices||[]).some(d => d.ma?.toUpperCase()===form.ma.trim().toUpperCase() && d.id !== device?.id)
    : false;
  const maError = maDuplicate ? "duplicate" : maPrefixMismatch ? "prefix" : null;

  // Tên lưu = tên cụ thể nếu có, không thì lấy tên loại
  const computedTen = form.tenCuThe?.trim() ? form.tenCuThe.trim() : form.loai;

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999}}>
      <div style={{...S.card,width:600,maxHeight:"90vh",overflow:"auto",padding:"28px 32px"}}>
        <div style={{fontSize:16,fontWeight:800,color:"#0f172a",marginBottom:6}}>
          {isAdd?"➕ Thêm thiết bị mới":"✏️ Chỉnh sửa thiết bị"}
        </div>
        <div style={{fontSize:12,color:"#94a3b8",marginBottom:20}}>
          Chọn <strong style={{color:"#6366f1"}}>Danh mục loại</strong> để tự sinh mã · Điền <strong style={{color:"#6366f1"}}>Tên cụ thể</strong> nếu muốn ghi rõ hơn (không bắt buộc)
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>

          {/* MÃ QUẢN LÝ */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>
              Mã quản lý {maIsAuto&&<span style={{fontSize:10,color:"#10b981",fontWeight:600,textTransform:"none",letterSpacing:0}}>✦ Tự động</span>}
            </div>
            <div style={{position:"relative"}}>
              <input
                style={{
                  ...S.input,
                  background: maIsAuto?"#f0fdf4":maError==="duplicate"?"#fef2f2":maError==="prefix"?"#fffbeb":"#fff",
                  color: maIsAuto?"#166534":maError==="duplicate"?"#991b1b":maError==="prefix"?"#92400e":"#334155",
                  fontWeight: (maIsAuto||maError)?700:400,
                  borderColor: maIsAuto?"#86efac":maError==="duplicate"?"#fca5a5":maError==="prefix"?"#fcd34d":"#e2e8f0",
                  paddingRight: (maIsAuto||maError)?36:12,
                  cursor: maIsAuto?"not-allowed":"text",
                  boxShadow: maError==="duplicate"?"0 0 0 3px rgba(239,68,68,0.15)":maError==="prefix"?"0 0 0 3px rgba(251,191,36,0.15)":"none",
                  transition:"all .15s",
                }}
                value={form.ma||""}
                onChange={e=>{ if(!maIsAuto) f("ma",e.target.value); }}
                readOnly={maIsAuto}
                placeholder="Mã quản lý..."
              />
              {maIsAuto   && <span style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",fontSize:14}}>🔒</span>}
              {maError==="duplicate" && <span style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",fontSize:15}}>🚫</span>}
              {maError==="prefix"    && <span style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",fontSize:15}}>⚠️</span>}
            </div>
            {maIsAuto && (
              <div style={{fontSize:10.5,color:"#64748b",marginTop:3}}>
                Tiền tố <strong style={{color:"#16a34a"}}>{prefix}</strong> · tiếp nối cuối cùng
              </div>
            )}
            {maError==="duplicate" && (
              <div style={{
                marginTop:6,padding:"8px 10px",borderRadius:8,
                background:"#fef2f2",border:"1px solid #fca5a5",
                fontSize:11,fontWeight:700,color:"#991b1b",
                display:"flex",alignItems:"center",gap:6
              }}>
                <span style={{fontSize:14}}>🚫</span>
                <span>Mã <strong style={{fontFamily:"monospace"}}>{form.ma}</strong> đã được dùng bởi thiết bị khác!
                  {(()=>{const dup=(allDevices||[]).find(d=>d.ma?.toUpperCase()===form.ma?.toUpperCase()&&d.id!==device?.id);
                  return dup?<span style={{color:"#dc2626"}}> ({dup.ten} — {dup.phongBan})</span>:null;})()}
                </span>
              </div>
            )}
            {maError==="prefix" && (
              <div style={{
                marginTop:6,padding:"8px 10px",borderRadius:8,
                background:"#fffbeb",border:"1px solid #fcd34d",
                fontSize:11,fontWeight:600,color:"#b45309",
                display:"flex",alignItems:"center",gap:6
              }}>
                <span style={{fontSize:13}}>⚠️</span>
                <span>Mã <strong>{form.ma}</strong> không khớp prefix <strong style={{color:"#d97706"}}>{prefix}</strong> · Vẫn có thể lưu</span>
              </div>
            )}
          </div>

          {/* DANH MỤC LOẠI THIẾT BỊ — dropdown bắt buộc */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>
              Danh mục loại thiết bị *
            </div>
            <select
              style={{...S.select, width:"100%", padding:"9px 12px", fontSize:13,
                borderColor: form.loai?"#c7d2fe":"#e2e8f0",
                background: form.loai?"#fafbff":"#fff",
                color: form.loai?"#334155":"#94a3b8",
              }}
              value={form.loai||""}
              onChange={e=>handleSelectLoai(e.target.value)}
            >
              <option value="">-- Chọn loại thiết bị --</option>
              {deviceCatalog.map(d=>(
                <option key={d.ten+d.prefix} value={d.ten}>[{d.prefix}] {d.ten}</option>
              ))}
            </select>
            {form.loai && (
              <div style={{fontSize:10.5,color:"#6366f1",marginTop:3,fontWeight:600}}>
                ✓ Loại: {form.loai}
              </div>
            )}
          </div>

          {/* TÊN CỤ THỂ — tùy chọn */}
          <div style={{gridColumn:"1/-1"}}>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>
              Tên cụ thể
              <span style={{fontSize:10,fontWeight:500,color:"#94a3b8",textTransform:"none",marginLeft:6,letterSpacing:0}}>
                (không bắt buộc — VD: "Dell PowerEdge R740", "Canon LBP2900 phòng 3A"...)
              </span>
            </div>
            <input
              style={{
                ...S.input,
                borderColor: form.tenCuThe?"#c7d2fe":"#e2e8f0",
                background: form.tenCuThe?"#fafbff":"#fff",
              }}
              value={form.tenCuThe||""}
              onChange={e=>f("tenCuThe",e.target.value)}
              placeholder={form.loai ? `VD: ${form.loai} phòng A3, hoặc tên model cụ thể...` : "Chọn loại thiết bị trước..."}
            />
            <div style={{fontSize:10.5,color:"#94a3b8",marginTop:3,display:"flex",alignItems:"center",gap:4}}>
              Tên lưu:
              <span style={{fontWeight:700,color:computedTen?"#334155":"#d1d5db"}}>
                {computedTen || "— chưa có —"}
              </span>
            </div>
          </div>

          {/* NHÃN HIỆU */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Nhãn hiệu</div>
            <input style={S.input} value={form.nhanHieu||""} onChange={e=>f("nhanHieu",e.target.value)} placeholder="Nhãn hiệu..."/>
          </div>

          {/* SERIAL */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Serial number</div>
            <input style={S.input} value={form.serial||""} onChange={e=>f("serial",e.target.value)} placeholder="Serial number..."/>
          </div>

          {/* NĂM SỬ DỤNG */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Năm sử dụng</div>
            <input style={S.input} value={form.nam||""} onChange={e=>f("nam",e.target.value)} placeholder="VD: 2024"/>
          </div>

          {/* NGƯỜI SỬ DỤNG */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Người sử dụng</div>
            <input style={S.input} value={form.nguoiDung||""} onChange={e=>f("nguoiDung",e.target.value)} placeholder="Người sử dụng..."/>
          </div>

          {/* PHÒNG BAN */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Phòng ban</div>
            <select style={{...S.select,width:"100%"}} value={form.phongBan} onChange={e=>f("phongBan",e.target.value)}>
              {(deptNames||PHONG_BANS).map(d=><option key={d}>{d}</option>)}
            </select>
          </div>

          {/* CẤU HÌNH */}
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Cấu hình</div>
            <input style={S.input} value={form.cauHinh||""} onChange={e=>f("cauHinh",e.target.value)} placeholder="RAM, HDD..."/>
          </div>

        </div>

        {/* GHI CHÚ */}
        <div style={{marginTop:14}}>
          <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Ghi chú</div>
          <textarea style={{...S.input,height:60,resize:"vertical"}} value={form.ghiChu||""} onChange={e=>f("ghiChu",e.target.value)}/>
        </div>

        {/* ACTIONS */}
        {/* ── MÃ GỢI Ý POPUP ── */}
        {maHint && (
          <div style={{
            position:"fixed",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
            zIndex:1100,background:"rgba(15,23,42,0.6)",backdropFilter:"blur(4px)"
          }}>
            <div style={{
              background:"#fff",borderRadius:20,padding:"32px 36px",width:400,
              boxShadow:"0 24px 60px rgba(0,0,0,0.25)",
              animation:"slideUp .2s ease",
            }}>
              <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>

              {/* ICON + TITLE */}
              <div style={{textAlign:"center",marginBottom:20}}>
                <div style={{
                  width:60,height:60,borderRadius:16,margin:"0 auto 12px",
                  background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:28
                }}>🏷️</div>
                <div style={{fontSize:16,fontWeight:800,color:"#0f172a"}}>Gợi ý mã quản lý</div>
                <div style={{fontSize:12,color:"#94a3b8",marginTop:4}}>
                  Loại <strong style={{color:"#6366f1"}}>{maHint.loai}</strong> · Tiền tố <code style={{background:"#f1f5f9",padding:"1px 6px",borderRadius:4,fontWeight:700,color:"#4f46e5"}}>{maHint.prefix}</code>
                </div>
              </div>

              {/* MÃ GỢI Ý */}
              <div style={{
                background:"linear-gradient(135deg,#eef2ff,#f5f3ff)",
                border:"2px solid #c7d2fe",borderRadius:14,
                padding:"18px 20px",textAlign:"center",marginBottom:20
              }}>
                <div style={{fontSize:11,fontWeight:700,color:"#6366f1",textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:6}}>
                  Mã tiếp theo đúng chuẩn
                </div>
                <div style={{fontSize:32,fontWeight:800,color:"#4f46e5",letterSpacing:"2px",fontFamily:"monospace"}}>
                  {maHint.suggestedMa}
                </div>
                <div style={{fontSize:11,color:"#94a3b8",marginTop:4}}>
                  Tiếp nối sau thiết bị cuối cùng trong hệ thống
                </div>
              </div>

              {/* 2 lựa chọn */}
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                <button
                  onClick={acceptSuggestedMa}
                  style={{
                    width:"100%",padding:"12px",borderRadius:11,border:"none",cursor:"pointer",
                    background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
                    color:"#fff",fontSize:14,fontWeight:700,
                    boxShadow:"0 4px 14px rgba(99,102,241,0.35)",transition:"opacity .15s"
                  }}
                  onMouseEnter={e=>e.currentTarget.style.opacity="0.9"}
                  onMouseLeave={e=>e.currentTarget.style.opacity="1"}
                >
                  ✅ Dùng mã <strong style={{fontFamily:"monospace",fontSize:15}}>{maHint.suggestedMa}</strong>
                </button>
                <button
                  onClick={()=>setMaHint(null)}
                  style={{
                    width:"100%",padding:"12px",borderRadius:11,border:"1.5px solid #e2e8f0",cursor:"pointer",
                    background:"#f8fafc",color:"#334155",fontSize:13,fontWeight:600,transition:"all .15s"
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.background="#f1f5f9";e.currentTarget.style.borderColor="#cbd5e1";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="#f8fafc";e.currentTarget.style.borderColor="#e2e8f0";}}
                >
                  ✏️ Tự nhập mã khác
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PREVIEW CARD */}
        {(form.loai||form.tenCuThe) && (
          <div style={{marginTop:14,padding:"10px 14px",borderRadius:10,background:"linear-gradient(135deg,#eef2ff,#f5f3ff)",border:"1px solid #c7d2fe",display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:9,background:"#6366f1",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>🖥️</div>
            <div>
              <div style={{fontSize:12,color:"#6366f1",fontWeight:700}}>{computedTen||"—"}</div>
              <div style={{fontSize:11,color:"#94a3b8",marginTop:1}}>
                {form.loai && <span>Loại: {form.loai}</span>}
                {form.ma && <span> · Mã: <code style={{fontWeight:700,color:"#4f46e5"}}>{form.ma}</code></span>}
              </div>
            </div>
          </div>
        )}

        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
          <button style={{...S.btn(),background:"#f1f5f9",color:"#64748b"}} onClick={onClose}>Hủy bỏ</button>
          <button
            style={{...S.btn(),background:(!form.loai||!form.ma||maDuplicate)?"#c7d2fe":"#6366f1",color:"#fff",cursor:(!form.loai||!form.ma||maDuplicate)?"not-allowed":"pointer"}}
            onClick={()=>{
              if(!form.loai) return alert("Vui lòng chọn danh mục loại thiết bị.");
              if(!form.ma)   return alert("Mã quản lý không được để trống.");
              if(maDuplicate) return alert(`Mã "${form.ma}" đã tồn tại trong hệ thống. Vui lòng dùng mã khác.`);
              onSave({...form, ten: computedTen, tenCuThe: form.tenCuThe||""});
            }}
          >💾 Lưu</button>
        </div>
      </div>
    </div>
  );
}

/* ─── REPAIR PAGE ─── */
function RepairPage({tickets,setTickets,devices,user,sub,setSub,editingTicket,setEditingTicket,deptNames}) {
  const [viewTicket,setViewTicket]=useState(null);
  const [filterTT,setFilterTT]=useState("");
  const [filterPB,setFilterPB]=useState("");
  const [search,setSearch]=useState("");

  // ── SORT & RESIZE ──
  const R_COLS = ["id","tieuDe","thietBi","phongBan","nguoiGui","trangThai","ngayGui","action"];
  const R_COL_DEF = {id:90,tieuDe:200,thietBi:160,phongBan:130,nguoiGui:120,trangThai:110,ngayGui:95,action:90};
  const R_HEADERS = [
    {key:"id",       label:"Mã phiếu"},
    {key:"tieuDe",   label:"Tiêu đề"},
    {key:"thietBi",  label:"Thiết bị"},
    {key:"phongBan", label:"Phòng ban"},
    {key:"nguoiGui", label:"Người gửi"},
    {key:"trangThai",label:"Trạng thái"},
    {key:"ngayGui",  label:"Ngày gửi"},
    {key:"action",   label:"Thao tác"},
  ];
  const [rColW, setRColW] = useState(R_COL_DEF);
  const [rSort, setRSort] = useState(null);
  const [rDir,  setRDir]  = useState("asc");
  const rRef = useRef(null);

  const handleRSort = (col) => {
    if(col==="action"||col==="thietBi") return;
    if(rSort===col) setRDir(d=>d==="asc"?"desc":"asc");
    else { setRSort(col); setRDir("asc"); }
  };
  const startRResize = (e, col) => {
    e.preventDefault(); e.stopPropagation();
    const sx=e.clientX, sw=rColW[col];
    const onMove=(ev)=>setRColW(p=>({...p,[col]:Math.max(40,sw+ev.clientX-sx)}));
    const onUp=()=>{ window.removeEventListener("mousemove",onMove); window.removeEventListener("mouseup",onUp); };
    window.addEventListener("mousemove",onMove);
    window.addEventListener("mouseup",onUp);
  };

  // ── hooks phải đặt trước mọi conditional return ──
  const allDepts = useMemo(()=>[...new Set(tickets.map(t=>t.phongBan).filter(Boolean))].sort(),[tickets]);
  const filtered = useMemo(()=>[...tickets].reverse().filter(t=>{
    if(filterTT && t.trangThai!==filterTT) return false;
    if(filterPB && t.phongBan!==filterPB) return false;
    if(search){const q=search.toLowerCase(); return t.tieuDe.toLowerCase().includes(q)||t.id.toLowerCase().includes(q)||(t.nguoiGui||"").toLowerCase().includes(q);}
    return true;
  }),[tickets,filterTT,filterPB,search]);

  const hasFilter = filterTT||filterPB||search;
  const newTicketNum = ()=>`SC-${String(tickets.length+1).padStart(3,"0")}`;

  const updateStatus=(id,status,note)=>{
    const ngay = new Date().toISOString().split("T")[0];
    updateDoc(doc(db,'tickets',id),{
      trangThai:status,
      ghiChuIT:note,
      ngayXuLy:status==="Hoàn thành"?ngay:""
    });
  };

  if(sub==="new"||sub==="edit") {
    return <RepairForm
      ticket={editingTicket}
      devices={devices}
      user={user}
      deptNames={deptNames}
      ticketId={editingTicket?editingTicket.id:newTicketNum()}
      onSave={(t)=>{
        const clean = Object.fromEntries(Object.entries(t).map(([k,v])=>[k,v??'']));
        setDoc(doc(db,'tickets',t.id), clean);
        setSub("list");
        setEditingTicket(null);
      }}
      onCancel={()=>{setSub("list");setEditingTicket(null);}}
    />;
  }

  const STATUS_OPTS = [
    {val:"Chờ xử lý",  color:"#f59e0b", bg:"#fffbeb", icon:"⏳"},
    {val:"Đang xử lý", color:"#3b82f6", bg:"#eff6ff", icon:"⚙️"},
    {val:"Hoàn thành", color:"#10b981", bg:"#f0fdf4", icon:"✅"},
  ];

  return (
    <div>
      {/* STATS */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:18}}>
        {[
          {label:"Tổng phiếu",val:tickets.length,color:"#6366f1",bg:"#eef2ff",icon:"📋"},
          {label:"Chờ xử lý",val:tickets.filter(t=>t.trangThai==="Chờ xử lý").length,color:"#f59e0b",bg:"#fffbeb",icon:"⏳"},
          {label:"Đang xử lý",val:tickets.filter(t=>t.trangThai==="Đang xử lý").length,color:"#3b82f6",bg:"#eff6ff",icon:"⚙️"},
          {label:"Hoàn thành",val:tickets.filter(t=>t.trangThai==="Hoàn thành").length,color:"#10b981",bg:"#f0fdf4",icon:"✅"},
        ].map((s,i)=>(
          <div key={i} style={{...S.card,padding:"16px 18px",display:"flex",alignItems:"center",gap:12,cursor:"pointer",transition:"transform .12s,box-shadow .12s"}}
            onClick={()=>{if(s.label!=="Tổng phiếu") setFilterTT(filterTT===s.val?"":s.val); else setFilterTT("");}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.1)";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
            <div style={{width:44,height:44,borderRadius:11,background:s.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{s.icon}</div>
            <div>
              <div style={{fontSize:10.5,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px"}}>{s.label}</div>
              <div style={{fontSize:24,fontWeight:800,color:s.color}}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* FILTER BAR */}
      <div style={{...S.card,padding:"14px 18px",marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12,justifyContent:"space-between",flexWrap:"wrap"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:13,fontWeight:700,color:"#334155"}}>📋 Danh sách phiếu sửa chữa</span>
            {filtered.length!==tickets.length && (
              <span style={{fontSize:11,fontWeight:700,background:"#6366f1",color:"#fff",padding:"2px 8px",borderRadius:99}}>{filtered.length} kết quả</span>
            )}
          </div>
          {hasFilter && (
            <button onClick={()=>{setFilterTT("");setFilterPB("");setSearch("");}}
              style={{fontSize:11.5,fontWeight:600,color:"#ef4444",background:"#fef2f2",border:"none",borderRadius:8,padding:"4px 12px",cursor:"pointer"}}>
              ✕ Xóa bộ lọc
            </button>
          )}
        </div>

        {/* FILTER CONTROLS */}
        <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"flex-end"}}>
          {/* Search */}
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontSize:10.5,fontWeight:700,color:"#94a3b8",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.5px"}}>🔍 Tìm kiếm</div>
            <input style={{...S.input,width:"100%",boxSizing:"border-box"}}
              placeholder="Mã phiếu, tiêu đề, người gửi..."
              value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>

          {/* Trạng thái */}
          <div style={{minWidth:160}}>
            <div style={{fontSize:10.5,fontWeight:700,color:"#94a3b8",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.5px"}}>Trạng thái</div>
            <div style={{display:"flex",gap:5}}>
              {STATUS_OPTS.map(o=>(
                <button key={o.val} onClick={()=>setFilterTT(filterTT===o.val?"":o.val)}
                  style={{fontSize:11,fontWeight:700,padding:"5px 10px",borderRadius:8,border:"none",cursor:"pointer",
                    background:filterTT===o.val?o.color:"#f1f5f9",
                    color:filterTT===o.val?"#fff":o.color,
                    boxShadow:filterTT===o.val?`0 2px 8px ${o.color}55`:"none",
                    transition:"all .15s"}}>
                  {o.icon} {o.val}
                </button>
              ))}
            </div>
          </div>


          {/* Phòng ban */}
          <div style={{minWidth:160}}>
            <div style={{fontSize:10.5,fontWeight:700,color:"#94a3b8",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.5px"}}>Phòng ban</div>
            <select style={{...S.select}} value={filterPB} onChange={e=>setFilterPB(e.target.value)}>
              <option value="">Tất cả phòng ban</option>
              {allDepts.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div style={{...S.card,overflow:"hidden"}}>
        {filtered.length===0 ? (
          <div style={{padding:"52px",textAlign:"center",color:"#94a3b8"}}>
            <div style={{fontSize:40,marginBottom:10}}>🔍</div>
            <div style={{fontSize:14,fontWeight:600,color:"#334155"}}>Không tìm thấy phiếu nào</div>
            <div style={{fontSize:12,marginTop:4}}>Thử thay đổi điều kiện lọc</div>
            <button onClick={()=>{setFilterTT("");setFilterPB("");setSearch("");}}
              style={{marginTop:14,...S.btn(),background:"#6366f1",color:"#fff"}}>Xóa bộ lọc</button>
          </div>
        ):(()=>{
            const rSorted = rSort
              ? [...filtered].sort((a,b)=>{
                  let va=a[rSort]??"", vb=b[rSort]??"";
                  va=String(va).toLowerCase(); vb=String(vb).toLowerCase();
                  if(va<vb)return rDir==="asc"?-1:1;
                  if(va>vb)return rDir==="asc"?1:-1;
                  return 0;
                })
              : filtered;
            const rThS = (col) => ({
              ...S.th, position:"relative", userSelect:"none",
              width:rColW[col], minWidth:rColW[col], maxWidth:rColW[col],
              cursor:(col==="action"||col==="thietBi")?"default":"pointer",
              whiteSpace:"nowrap", overflow:"hidden",
              background:rSort===col?"#e8eaff":"#f8fafc",
            });
            return (
              <div style={{overflowX:"auto"}}>
                <table style={{borderCollapse:"collapse",tableLayout:"fixed",width:Object.values(rColW).reduce((a,b)=>a+b,0)}}>
                  <colgroup>{R_HEADERS.map(h=><col key={h.key} style={{width:rColW[h.key]}}/>)}</colgroup>
                  <thead><tr>
                    {R_HEADERS.map(h=>(
                      <th key={h.key} style={rThS(h.key)} onClick={()=>handleRSort(h.key)}>
                        <span style={{display:"flex",alignItems:"center",gap:2,overflow:"hidden",textOverflow:"ellipsis"}}>
                          {h.label}
                          {h.key!=="action"&&h.key!=="thietBi"&&(
                            rSort===h.key
                              ?<span style={{fontSize:11,color:"#6366f1",marginLeft:2}}>{rDir==="asc"?"▲":"▼"}</span>
                              :<span style={{opacity:0.25,fontSize:10,marginLeft:2}}>⇅</span>
                          )}
                        </span>
                        {h.key!=="action"&&(
                          <div onMouseDown={e=>startRResize(e,h.key)} onClick={e=>e.stopPropagation()}
                            style={{position:"absolute",right:0,top:0,bottom:0,width:6,cursor:"col-resize",zIndex:10,borderRight:"2px solid transparent",transition:"border-color .15s"}}
                            onMouseEnter={e=>e.currentTarget.style.borderRightColor="#6366f1"}
                            onMouseLeave={e=>e.currentTarget.style.borderRightColor="transparent"}/>
                        )}
                      </th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {rSorted.map(t=>{
                      const dev=devices.find(d=>d.id===t.thietBiId);
                      return (
                        <tr key={t.id} onMouseEnter={e=>e.currentTarget.style.background="#fafbff"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                          <td style={{...S.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}><code style={{fontSize:11,background:"#f1f5f9",padding:"2px 6px",borderRadius:4,fontWeight:700}}>{t.id}</code></td>
                          <td style={{...S.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",cursor:"pointer",color:"#3b82f6",fontWeight:600}} onClick={()=>setViewTicket(t)} title={t.tieuDe}>{t.tieuDe}</td>
                          <td style={{...S.td,fontSize:11.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{dev?`${dev.ma} – ${dev.ten}`:"—"}</td>
                          <td style={{...S.td,fontSize:11.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.phongBan}</td>
                          <td style={{...S.td,fontSize:11.5,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.nguoiGui}</td>
                          <td style={{...S.td,overflow:"hidden"}}><span style={S.statusBadge(t.trangThai)}>{t.trangThai}</span></td>
                          <td style={{...S.td,fontSize:11.5,color:"#94a3b8",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.ngayGui}</td>
                          <td style={{...S.td,textAlign:"center"}}>
                            <div style={{display:"flex",gap:5,justifyContent:"center"}}>
                              <button style={{...S.btn("sm"),background:"#eff6ff",color:"#3b82f6"}} onClick={()=>setViewTicket(t)}>👁</button>
                              {user.role==="admin" && t.trangThai!=="Hoàn thành" && (
                                <button style={{...S.btn("sm"),background:"#f0fdf4",color:"#10b981"}} onClick={()=>{setEditingTicket(t);setSub("edit");}}>✏️</button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })()}
      </div>

      {/* DETAIL MODAL */}
      {viewTicket && <TicketDetail ticket={viewTicket} devices={devices} user={user} onClose={()=>setViewTicket(null)} onUpdateStatus={(id,st,note)=>{updateStatus(id,st,note);setViewTicket(prev=>({...prev,trangThai:st,ghiChuIT:note}));}}/>}
    </div>
  );
}

/* ─── PHIẾU ĐỀ NGHỊ SỬA CHỮA FORM ─── */
function RepairForm({ticket,devices,user,ticketId,onSave,onCancel,deptNames}) {
  const today=new Date().toISOString().split("T")[0];
  const [form,setForm]=useState(ticket||{
    id:ticketId, tieuDe:"", thietBiId:"", phongBan:user.dept||PHONG_BANS[0],
    nguoiGui:user.name, ngayGui:today, moTa:"",
    trangThai:"Chờ xử lý", ghiChuIT:"", ngayXuLy:null,
    trieuChung:[], thoiGianHuHong:"", filterNguoiDung:"",
  });
  const f=(k,v)=>setForm(p=>({...p,[k]:v}));

  const deptDevices = devices.filter(d=>d.phongBan===form.phongBan);
  // Danh sách người dùng duy nhất trong phòng ban đang chọn
  const nguoiDungList = [...new Set(deptDevices.map(d=>d.nguoiDung).filter(Boolean))].sort();
  // Thiết bị lọc thêm theo người dùng nếu đã chọn
  const filteredDevices = form.filterNguoiDung
    ? deptDevices.filter(d=>d.nguoiDung===form.filterNguoiDung)
    : deptDevices;
  const selDev = devices.find(d=>d.id===Number(form.thietBiId)||d.id===form.thietBiId);

  const TRIEU_CHUNG=["Không khởi động được","Màn hình bị lỗi","Kết nối mạng lỗi","Phần mềm bị lỗi","Khác"];

  const toggleTC=(tc)=>f("trieuChung",form.trieuChung.includes(tc)?form.trieuChung.filter(x=>x!==tc):[...form.trieuChung,tc]);

  const [mediaFiles, setMediaFiles] = useState([]);
  const mediaInputRef = useRef(null);

  const handleMediaAdd = (e) => {
    const files = Array.from(e.target.files);
    const results = [];
    let pending = files.length;
    if(!pending) return;
    files.forEach(file => {
      if(file.type.startsWith("video/")) {
        const url = URL.createObjectURL(file);
        const vid = document.createElement("video");
        vid.preload = "metadata";
        vid.onloadedmetadata = () => {
          URL.revokeObjectURL(url);
          if(vid.duration > 5) {
            alert(`Video "${file.name}" vượt quá 5 giây (${vid.duration.toFixed(1)}s). Vui lòng chọn video ngắn hơn.`);
          } else {
            const reader = new FileReader();
            reader.onload = (ev) => {
              results.push({name:file.name, type:"video", src:ev.target.result, size:file.size});
              pending--;
              if(pending===0) setMediaFiles(prev=>[...prev,...results]);
            };
            reader.readAsDataURL(file);
          }
        };
        vid.src = url;
      } else {
        const reader = new FileReader();
        reader.onload = (ev) => {
          results.push({name:file.name, type:"image", src:ev.target.result, size:file.size});
          pending--;
          if(pending===0) setMediaFiles(prev=>[...prev,...results]);
        };
        reader.readAsDataURL(file);
      }
    });
    e.target.value = "";
  };

  const removeMedia = (idx) => setMediaFiles(prev=>prev.filter((_,i)=>i!==idx));

  const handleSubmit=()=>{
    if(!form.tieuDe||!form.moTa) return alert("Vui lòng điền đầy đủ Tiêu đề và Mô tả sự cố.");
    const extra = selDev ? {
      thietBiId: selDev.id,
      thietBiMa: selDev.ma||"",
      thietBi: selDev.ma||"",
      thietBiTen: selDev.ten||"",
    } : {};
    onSave({...form, ...extra, id:ticketId});
  };

  return (
    <div>
      {/* HEADER PHIẾU */}
      <div style={{...S.card,padding:"20px 24px",marginBottom:16,background:"linear-gradient(135deg,#0f172a,#1e293b)",border:"none"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{color:"#a5b4fc",fontSize:11,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",marginBottom:4}}>PHIẾU ĐỀ NGHỊ SỬA CHỮA THIẾT BỊ CNTT</div>
            <div style={{color:"#fff",fontSize:20,fontWeight:800}}>🔧 {ticket?"Chỉnh sửa phiếu":"Tạo phiếu mới"} — {ticketId}</div>
            <div style={{color:"#94a3b8",fontSize:12,marginTop:4}}>Điền đầy đủ thông tin để bộ phận IT xử lý nhanh nhất</div>
          </div>
          <button style={{...S.btn(),background:"rgba(255,255,255,0.1)",color:"#94a3b8",border:"1px solid rgba(255,255,255,0.1)"}} onClick={onCancel}>✕ Đóng</button>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:16}}>
        {/* LEFT */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {/* THÔNG TIN PHIẾU */}
          <div style={{...S.card,padding:"20px 22px"}}>
            <div style={{fontSize:13,fontWeight:800,color:"#0f172a",marginBottom:14,paddingBottom:10,borderBottom:"1px solid #f1f5f9"}}>📋 Thông tin phiếu</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div>
                <Label>Mã phiếu</Label>
                <input style={{...S.input,background:"#f8fafc",color:"#6366f1",fontWeight:700}} value={ticketId} readOnly/>
              </div>
              <div>
                <Label>Ngày gửi</Label>
                <input style={{...S.input,background:"#f8fafc"}} value={form.ngayGui} readOnly/>
              </div>
              <div style={{gridColumn:"1/-1"}}>
                <Label>Người gửi *</Label>
                <input style={S.input} value={form.nguoiGui} onChange={e=>f("nguoiGui",e.target.value)}/>
              </div>
            </div>
            <div style={{marginTop:12}}>
              <Label>Tiêu đề sự cố *</Label>
              <input style={S.input} value={form.tieuDe} onChange={e=>f("tieuDe",e.target.value)} placeholder="VD: Máy in MI014 không kéo giấy, bị kẹt thường xuyên..."/>
            </div>
          </div>

          {/* THÔNG TIN THIẾT BỊ */}
          <div style={{...S.card,padding:"20px 22px"}}>
            <div style={{fontSize:13,fontWeight:800,color:"#0f172a",marginBottom:14,paddingBottom:10,borderBottom:"1px solid #f1f5f9"}}>🖥️ Thiết bị cần sửa chữa</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>

              {/* CỘT 1: PHÒNG BAN */}
              <div>
                <Label>Phòng ban *</Label>
                <select style={{...S.select,width:"100%"}}
                  value={form.phongBan}
                  onChange={e=>{
                    f("phongBan",e.target.value);
                    setForm(p=>({...p,phongBan:e.target.value,thietBiId:"",filterNguoiDung:""}));
                  }}>
                  {(deptNames||PHONG_BANS).map(d=><option key={d}>{d}</option>)}
                </select>
                <div style={{fontSize:10.5,color:"#94a3b8",marginTop:3}}>
                  {deptDevices.length} thiết bị trong phòng
                </div>
              </div>

              {/* CỘT 2: NGƯỜI DÙNG */}
              <div>
                <Label>Người dùng</Label>
                <select style={{
                  ...S.select,width:"100%",
                  borderColor: form.filterNguoiDung?"#c7d2fe":"#e2e8f0",
                  background: form.filterNguoiDung?"#fafbff":"#fff",
                  color: form.filterNguoiDung?"#334155":"#94a3b8",
                }}
                  value={form.filterNguoiDung}
                  onChange={e=>{
                    setForm(p=>({...p,filterNguoiDung:e.target.value,thietBiId:""}));
                  }}>
                  <option value="">-- Tất cả --</option>
                  {nguoiDungList.map(nd=><option key={nd} value={nd}>{nd}</option>)}
                </select>
                {form.filterNguoiDung && (
                  <div style={{fontSize:10.5,color:"#6366f1",marginTop:3,fontWeight:600}}>
                    {filteredDevices.length} thiết bị của {form.filterNguoiDung}
                  </div>
                )}
              </div>

              {/* CỘT 3: THIẾT BỊ */}
              <div>
                <Label>Chọn thiết bị *</Label>
                <select style={{
                  ...S.select,width:"100%",
                  borderColor: form.thietBiId?"#c7d2fe":"#e2e8f0",
                  background: form.thietBiId?"#fafbff":"#fff",
                }}
                  value={form.thietBiId}
                  onChange={e=>f("thietBiId",Number(e.target.value))}>
                  <option value="">-- Chọn thiết bị --</option>
                  {filteredDevices.map(d=>(
                    <option key={d.id} value={d.id}>
                      [{d.ma}] {d.ten}{d.nhanHieu?` – ${d.nhanHieu}`:""}
                    </option>
                  ))}
                </select>
                {filteredDevices.length===0 && form.phongBan && (
                  <div style={{fontSize:10.5,color:"#f59e0b",marginTop:3}}>⚠️ Không có thiết bị khớp</div>
                )}
              </div>

            </div>

            {/* THÔNG TIN THIẾT BỊ ĐÃ CHỌN */}
            {selDev && (
              <div style={{marginTop:14,background:"linear-gradient(135deg,#f8fafc,#f0f7ff)",borderRadius:12,padding:"14px 16px",border:"1px solid #e0e7ff"}}>
                <div style={{fontSize:10.5,fontWeight:700,color:"#6366f1",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:10}}>
                  🖥️ Thông tin thiết bị đã chọn
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                  {[
                    ["Mã QL",    selDev.ma],
                    ["Nhãn hiệu",selDev.nhanHieu||"—"],
                    ["Serial",   selDev.serial||"Chưa có"],
                    ["Năm SD",   selDev.nam||"—"],
                    ["Người dùng",selDev.nguoiDung||"—"],
                    ["Ghi chú",  selDev.ghiChu||"—"],
                  ].map(([l,v])=>(
                    <div key={l}>
                      <div style={{fontSize:9.5,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.4px"}}>{l}</div>
                      <div style={{fontSize:12.5,fontWeight:600,color:"#334155",marginTop:1}}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* THỜI ĐIỂM PHÁT HIỆN */}
            <div style={{marginTop:12}}>
              <Label>Thời điểm phát hiện hỏng</Label>
              <input style={S.input} value={form.thoiGianHuHong} onChange={e=>f("thoiGianHuHong",e.target.value)} placeholder="VD: Sáng 11/03/2026 lúc 8h..."/>
            </div>
          </div>

          {/* MÔ TẢ + UPLOAD */}
          <div style={{...S.card,padding:"20px 22px"}}>
            <div style={{fontSize:13,fontWeight:800,color:"#0f172a",marginBottom:14,paddingBottom:10,borderBottom:"1px solid #f1f5f9"}}>📝 Mô tả chi tiết sự cố *</div>
            <textarea style={{...S.input,height:90,resize:"vertical"}} value={form.moTa} onChange={e=>f("moTa",e.target.value)} placeholder="Mô tả chi tiết hiện tượng hỏng hóc, triệu chứng, ảnh hưởng đến công việc..."/>

            {/* UPLOAD MEDIA */}
            <div style={{marginTop:14}}>
              <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.5px"}}>
                📎 Đính kèm ảnh / video (video tối đa 5 giây)
              </div>
              <input ref={mediaInputRef} type="file" accept="image/*,video/*" multiple onChange={handleMediaAdd} style={{display:"none"}}/>
              <button type="button"
                onClick={()=>mediaInputRef.current?.click()}
                style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",borderRadius:10,border:"2px dashed #c7d2fe",background:"#f5f7ff",color:"#6366f1",fontSize:12.5,fontWeight:700,cursor:"pointer",width:"100%",justifyContent:"center",transition:"all .15s"}}
                onMouseEnter={e=>{e.currentTarget.style.background="#eef2ff";e.currentTarget.style.borderColor="#6366f1";}}
                onMouseLeave={e=>{e.currentTarget.style.background="#f5f7ff";e.currentTarget.style.borderColor="#c7d2fe";}}>
                <span style={{fontSize:18}}>📷</span> Chọn ảnh hoặc video để đính kèm
              </button>

              {mediaFiles.length>0 && (
                <div style={{marginTop:12,display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:10}}>
                  {mediaFiles.map((m,i)=>(
                    <div key={i} style={{position:"relative",borderRadius:10,overflow:"hidden",border:"1.5px solid #e2e8f0",background:"#f8fafc"}}>
                      {m.type==="image"
                        ? <img src={m.src} alt={m.name} style={{width:"100%",height:90,objectFit:"cover",display:"block"}}/>
                        : <video src={m.src} style={{width:"100%",height:90,objectFit:"cover",display:"block"}} controls muted/>
                      }
                      <div style={{padding:"4px 6px",fontSize:10,color:"#64748b",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}} title={m.name}>
                        {m.type==="video"?"🎥":"🖼️"} {m.name}
                      </div>
                      <button onClick={()=>removeMedia(i)}
                        style={{position:"absolute",top:4,right:4,width:20,height:20,borderRadius:"50%",background:"rgba(0,0,0,0.55)",color:"#fff",border:"none",cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}}>
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ACTIONS */}
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button style={{...S.btn(),background:"#f1f5f9",color:"#64748b"}} onClick={onCancel}>Hủy bỏ</button>
            <button style={{...S.btn(),background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",boxShadow:"0 4px 14px rgba(99,102,241,0.3)"}} onClick={handleSubmit}>
              📤 {ticket?"Cập nhật phiếu":"Gửi phiếu sửa chữa"}
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {/* TRIỆU CHỨNG */}
          <div style={{...S.card,padding:"20px 22px"}}>
            <div style={{fontSize:13,fontWeight:800,color:"#0f172a",marginBottom:12,paddingBottom:10,borderBottom:"1px solid #f1f5f9"}}>🩺 Triệu chứng hỏng hóc</div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {TRIEU_CHUNG.map(tc=>(
                <label key={tc} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",padding:"6px 8px",borderRadius:7,background:form.trieuChung.includes(tc)?"#eef2ff":"transparent",border:form.trieuChung.includes(tc)?"1.5px solid #c7d2fe":"1.5px solid transparent"}}>
                  <input type="checkbox" checked={form.trieuChung.includes(tc)} onChange={()=>toggleTC(tc)} style={{accentColor:"#6366f1"}}/>
                  <span style={{fontSize:12.5,fontWeight:form.trieuChung.includes(tc)?600:400,color:form.trieuChung.includes(tc)?"#4f46e5":"#334155"}}>{tc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* THÔNG TIN PHIẾU (readonly) */}
          <div style={{...S.card,padding:"20px 22px",background:"#f8fafc"}}>
            <div style={{fontSize:12,fontWeight:800,color:"#64748b",marginBottom:10,textTransform:"uppercase",letterSpacing:"0.5px"}}>📊 Trạng thái phiếu</div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:12,color:"#94a3b8"}}>Mã phiếu</span>
                <code style={{fontSize:12,background:"#e0e7ff",padding:"2px 8px",borderRadius:5,color:"#4f46e5",fontWeight:700}}>{ticketId}</code>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:12,color:"#94a3b8"}}>Trạng thái</span>
                <span style={S.statusBadge(form.trangThai)}>{form.trangThai}</span>
              </div>

            </div>
          </div>

          {/* HƯỚNG DẪN */}
          <div style={{...S.card,padding:"16px 18px",background:"#f0fdf4",border:"1px solid #bbf7d0"}}>
            <div style={{fontSize:12,fontWeight:700,color:"#15803d",marginBottom:8}}>💡 Hướng dẫn gửi phiếu</div>
            <div style={{fontSize:11.5,color:"#166534",lineHeight:1.7}}>
              1. Điền đầy đủ thông tin phiếu<br/>
              2. Chọn đúng thiết bị bị hỏng<br/>
              3. Mô tả chi tiết sự cố giúp IT xử lý nhanh hơn<br/>
              4. Sau khi gửi, IT sẽ phản hồi trong vòng 24 giờ<br/>
              5. Theo dõi trạng thái trong mục Sửa Chữa
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label({children}) {
  return <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>{children}</div>;
}

/* ─── TICKET DETAIL ─── */
function TicketDetail({ticket,devices,user,onClose,onUpdateStatus}) {
  const dev=devices.find(d=>d.id===ticket.thietBiId);
  const [note,setNote]=useState(ticket.ghiChuIT||"");
  const [st,setSt]=useState(ticket.trangThai);

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999}}>
      <div style={{...S.card,width:640,maxHeight:"85vh",overflow:"auto"}}>
        <div style={{padding:"20px 24px",background:"linear-gradient(135deg,#0f172a,#1e293b)",borderRadius:"13px 13px 0 0"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{color:"#a5b4fc",fontSize:11,fontWeight:700,letterSpacing:"1px"}}>PHIẾU SỬA CHỮA</div>
              <div style={{color:"#fff",fontSize:18,fontWeight:800,marginTop:2}}>{ticket.id} — {ticket.tieuDe}</div>
            </div>
            <button style={{background:"rgba(255,255,255,0.1)",border:"none",color:"#94a3b8",borderRadius:8,padding:"6px 12px",cursor:"pointer",fontSize:14}} onClick={onClose}>✕</button>
          </div>
        </div>
        <div style={{padding:"22px 24px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
            <InfoBlock label="Người gửi" val={ticket.nguoiGui}/>
            <InfoBlock label="Phòng ban" val={ticket.phongBan}/>
            <InfoBlock label="Ngày gửi" val={ticket.ngayGui}/>

          </div>
          {dev && (
            <div style={{background:"#f8fafc",borderRadius:10,padding:"14px 16px",marginBottom:16}}>
              <div style={{fontSize:11,fontWeight:700,color:"#6366f1",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.5px"}}>🖥️ Thiết bị</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                {[["Mã QL",dev.ma],["Tên",dev.ten],["Nhãn hiệu",dev.nhanHieu||"—"],["Serial",dev.serial||"Chưa có"],["Năm SD",dev.nam||"—"],["Người dùng",dev.nguoiDung||"—"]].map(([l,v])=>(
                  <div key={l}><div style={{fontSize:10,color:"#94a3b8",fontWeight:700,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:12.5,fontWeight:600,color:"#334155"}}>{v}</div></div>
                ))}
              </div>
            </div>
          )}
          <div style={{marginBottom:14}}>
            <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.5px"}}>Mô tả sự cố</div>
            <div style={{background:"#f8fafc",borderRadius:8,padding:"12px 14px",fontSize:13,color:"#334155",lineHeight:1.6}}>{ticket.moTa}</div>
          </div>
          {ticket.trieuChung?.length>0 && (
            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.5px"}}>Triệu chứng</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {ticket.trieuChung.map(tc=><span key={tc} style={{background:"#eef2ff",color:"#4f46e5",fontSize:11.5,fontWeight:600,padding:"3px 10px",borderRadius:99}}>{tc}</span>)}
              </div>
            </div>
          )}
          {user.role==="admin" && ticket.trangThai!=="Hoàn thành" && (
            <div style={{borderTop:"1px solid #f1f5f9",paddingTop:14,marginTop:14}}>
              <div style={{fontSize:12,fontWeight:800,color:"#0f172a",marginBottom:10}}>⚙️ Xử lý phiếu (IT)</div>
              <div style={{marginBottom:10}}>
                <Label>Ghi chú xử lý</Label>
                <textarea style={{...S.input,height:70,resize:"vertical"}} value={note} onChange={e=>setNote(e.target.value)} placeholder="Ghi chú kết quả xử lý, linh kiện thay thế..."/>
              </div>
              <div style={{display:"flex",gap:8}}>
                <select style={S.select} value={st} onChange={e=>setSt(e.target.value)}>
                  {["Chờ xử lý","Đang xử lý","Hoàn thành","Từ chối"].map(x=><option key={x}>{x}</option>)}
                </select>
                <button style={{...S.btn(),background:"#6366f1",color:"#fff",flex:1}} onClick={()=>{onUpdateStatus(ticket.id,st,note);onClose();}}>Cập nhật trạng thái</button>
              </div>
            </div>
          )}
          {ticket.ghiChuIT && (
            <div style={{background:"#f0fdf4",borderRadius:10,padding:"12px 14px",marginTop:12,border:"1px solid #bbf7d0"}}>
              <div style={{fontSize:11,fontWeight:700,color:"#15803d",marginBottom:4}}>✅ GHI CHÚ IT</div>
              <div style={{fontSize:12.5,color:"#166534"}}>{ticket.ghiChuIT}</div>
              {ticket.ngayXuLy && <div style={{fontSize:11,color:"#4ade80",marginTop:4}}>Hoàn thành: {ticket.ngayXuLy}</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoBlock({label,val}) {
  return (
    <div><div style={{fontSize:10.5,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:3}}>{label}</div>
      <div style={{fontSize:13,fontWeight:600,color:"#334155"}}>{val}</div>
    </div>
  );
}

/* ─── REPORTS ─── */
/* ════════════════════════════════════════════════════════
   LỊCH SỬ SỬA CHỮA
   ════════════════════════════════════════════════════════ */
function HistoryPage({devices, tickets, deptNames}) {
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterLoai, setFilterLoai] = useState("");
  const [selectedDevice, setSelectedDevice] = useState(null);

  // Tất cả loại thiết bị duy nhất
  const allLoai = [...new Set(devices.map(d=>d.ten).filter(Boolean))].sort();

  // Lọc thiết bị
  const filteredDevices = devices.filter(d => {
    if(filterDept && d.phongBan!==filterDept) return false;
    if(filterLoai && d.ten!==filterLoai) return false;
    if(search){
      const q=search.toLowerCase();
      return (d.ma||"").toLowerCase().includes(q)||(d.ten||"").toLowerCase().includes(q)||(d.nhanHieu||"").toLowerCase().includes(q)||(d.nguoiDung||"").toLowerCase().includes(q);
    }
    return true;
  });

  // Với mỗi thiết bị, tính số phiếu sửa chữa
  const getTickets = (dev) => tickets.filter(t => {
    // Match by thietBiId (number or string)
    if(t.thietBiId!==undefined && t.thietBiId!==null && t.thietBiId!=="") {
      if(String(t.thietBiId)===String(dev.id)) return true;
      if(Number(t.thietBiId)===Number(dev.id)) return true;
    }
    // Match by phongBan + device ma/ten in tieuDe (fallback)
    if(t.phongBan===dev.phongBan && dev.ma && t.tieuDe && t.tieuDe.includes(dev.ma)) return true;
    // Match by thietBi field
    if(t.thietBi && (t.thietBi===dev.ma || t.thietBi===dev.ten)) return true;
    return false;
  }).sort((a,b)=>new Date(b.ngayGui)-new Date(a.ngayGui));

  const devTickets = selectedDevice ? getTickets(selectedDevice) : [];

  const statusMeta = {
    "Chờ xử lý":  {color:"#f59e0b",bg:"#fffbeb",icon:"⏳"},
    "Đang xử lý": {color:"#3b82f6",bg:"#eff6ff",icon:"⚙️"},
    "Hoàn thành": {color:"#10b981",bg:"#f0fdf4",icon:"✅"},
    "Từ chối":    {color:"#ef4444",bg:"#fef2f2",icon:"❌"},
  };

  // ── LIST VIEW ──
  if(!selectedDevice) return (
    <div>
      {/* HEADER */}
      <div style={{...S.card,padding:"20px 24px",marginBottom:16,background:"linear-gradient(135deg,#0f172a,#1e293b)",border:"none"}}>
        <div style={{color:"rgba(255,255,255,0.5)",fontSize:11,fontWeight:700,letterSpacing:"1.2px",textTransform:"uppercase"}}>LỊCH SỬ SỬA CHỮA</div>
        <div style={{color:"#fff",fontSize:20,fontWeight:800,marginTop:4}}>Hồ sơ sửa chữa theo thiết bị</div>
        <div style={{color:"rgba(255,255,255,0.45)",fontSize:12.5,marginTop:4}}>
          Tra cứu toàn bộ lịch sử phiếu yêu cầu · {devices.length} thiết bị · {tickets.length} phiếu đã ghi nhận
        </div>
      </div>

      {/* FILTER BAR */}
      <div style={{...S.card,padding:"14px 18px",marginBottom:14}}>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontSize:10.5,fontWeight:700,color:"#94a3b8",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>🔍 Tìm kiếm</div>
            <input style={{...S.input}} placeholder="Mã thiết bị, tên, nhãn hiệu, người dùng..."
              value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <div style={{minWidth:180}}>
            <div style={{fontSize:10.5,fontWeight:700,color:"#94a3b8",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Phòng ban</div>
            <select style={{...S.select,width:"100%"}} value={filterDept} onChange={e=>setFilterDept(e.target.value)}>
              <option value="">Tất cả phòng ban</option>
              {(deptNames||[]).map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
          <div style={{minWidth:180}}>
            <div style={{fontSize:10.5,fontWeight:700,color:"#94a3b8",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Loại thiết bị</div>
            <select style={{...S.select,width:"100%"}} value={filterLoai} onChange={e=>setFilterLoai(e.target.value)}>
              <option value="">Tất cả loại</option>
              {allLoai.map(l=><option key={l}>{l}</option>)}
            </select>
          </div>
          {(search||filterDept||filterLoai) && (
            <button onClick={()=>{setSearch("");setFilterDept("");setFilterLoai("");}}
              style={{...S.btn("sm"),background:"#fef2f2",color:"#ef4444",border:"none"}}>✕ Xóa lọc</button>
          )}
        </div>
        <div style={{marginTop:10,fontSize:12,color:"#94a3b8"}}>
          Hiển thị <strong style={{color:"#334155"}}>{filteredDevices.length}</strong> / {devices.length} thiết bị
        </div>
      </div>

      {/* DEVICE GRID */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
        {filteredDevices.map(dev=>{
          const devT = getTickets(dev);
          const lastT = devT[0];
          const doneCount = devT.filter(t=>t.trangThai==="Hoàn thành").length;
          const pendingCount = devT.filter(t=>["Chờ xử lý","Đang xử lý"].includes(t.trangThai)).length;
          const riskLevel = devT.length>=4?"high":devT.length>=2?"medium":"low";
          const riskColor = {high:"#ef4444",medium:"#f59e0b",low:"#10b981"};
          const riskBg    = {high:"#fef2f2",medium:"#fffbeb",low:"#f0fdf4"};
          const riskLabel = {high:"Hay hỏng",medium:"Cần theo dõi",low:"Ổn định"};
          return (
            <div key={dev.id}
              onClick={()=>setSelectedDevice(dev)}
              style={{
                ...S.card, padding:"16px 18px", cursor:"pointer",
                transition:"all .18s", borderColor: pendingCount>0?"#fca5a5":"#e2e8f0",
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 10px 28px rgba(0,0,0,0.1)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}
            >
              {/* CARD HEADER */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                <div>
                  <div style={{fontSize:13.5,fontWeight:800,color:"#0f172a",lineHeight:1.3}}>{dev.ten}</div>
                  <div style={{fontSize:11.5,color:"#94a3b8",marginTop:2}}>
                    <code style={{background:"#f1f5f9",padding:"1px 5px",borderRadius:4,fontWeight:700,color:"#4f46e5",fontSize:11}}>{dev.ma}</code>
                    {dev.nhanHieu&&<span style={{marginLeft:6}}>{dev.nhanHieu}</span>}
                  </div>
                </div>
                <div style={{
                  fontSize:10.5,fontWeight:700,padding:"3px 9px",borderRadius:99,
                  color:riskColor[riskLevel],background:riskBg[riskLevel],
                  border:`1px solid ${riskColor[riskLevel]}33`, flexShrink:0
                }}>{riskLabel[riskLevel]}</div>
              </div>

              {/* INFO ROW */}
              <div style={{fontSize:11.5,color:"#64748b",display:"flex",gap:12,marginBottom:10,flexWrap:"wrap"}}>
                <span>🏥 {dev.phongBan||"—"}</span>
                {dev.nguoiDung&&<span>👤 {dev.nguoiDung}</span>}
                {dev.nam&&<span>📅 {dev.nam}</span>}
              </div>

              {/* TICKET STATS */}
              <div style={{display:"flex",gap:8,marginBottom:devT.length>0?10:0}}>
                <div style={{flex:1,background:"#f8fafc",borderRadius:9,padding:"8px 10px",textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:800,color:"#6366f1"}}>{devT.length}</div>
                  <div style={{fontSize:10,color:"#94a3b8",fontWeight:600}}>Tổng phiếu</div>
                </div>
                <div style={{flex:1,background:"#f0fdf4",borderRadius:9,padding:"8px 10px",textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:800,color:"#10b981"}}>{doneCount}</div>
                  <div style={{fontSize:10,color:"#94a3b8",fontWeight:600}}>Hoàn thành</div>
                </div>
                <div style={{flex:1,background:pendingCount>0?"#fff7ed":"#f8fafc",borderRadius:9,padding:"8px 10px",textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:800,color:pendingCount>0?"#f59e0b":"#94a3b8"}}>{pendingCount}</div>
                  <div style={{fontSize:10,color:"#94a3b8",fontWeight:600}}>Đang mở</div>
                </div>
              </div>

              {/* LAST TICKET */}
              {lastT && (
                <div style={{background:"#f8fafc",borderRadius:8,padding:"8px 10px",borderLeft:`3px solid ${statusMeta[lastT.trangThai]?.color||"#e2e8f0"}`}}>
                  <div style={{fontSize:10,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",marginBottom:2}}>Gần nhất</div>
                  <div style={{fontSize:12,fontWeight:600,color:"#334155",lineHeight:1.4}}>{lastT.tieuDe||"—"}</div>
                  <div style={{fontSize:11,color:"#94a3b8",marginTop:2,display:"flex",justifyContent:"space-between"}}>
                    <span>{lastT.ngayGui||"—"}</span>
                    <span style={{color:statusMeta[lastT.trangThai]?.color||"#64748b",background:statusMeta[lastT.trangThai]?.bg||"#f1f5f9",padding:"1px 7px",borderRadius:99,fontSize:10.5,fontWeight:700}}>{lastT.trangThai}</span>
                  </div>
                </div>
              )}
              {devT.length===0 && (
                <div style={{fontSize:11.5,color:"#cbd5e1",textAlign:"center",padding:"6px 0"}}>Chưa có phiếu sửa chữa</div>
              )}
            </div>
          );
        })}
      </div>

      {filteredDevices.length===0 && (
        <div style={{textAlign:"center",padding:"60px 0",color:"#94a3b8"}}>
          <div style={{fontSize:40,marginBottom:10}}>🔍</div>
          <div style={{fontSize:15,fontWeight:700}}>Không tìm thấy thiết bị nào</div>
          <div style={{fontSize:13,marginTop:4}}>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</div>
        </div>
      )}
    </div>
  );

  // ── DETAIL VIEW: timeline of a device ──
  return (
    <div>
      {/* BACK + HEADER */}
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
        <button onClick={()=>setSelectedDevice(null)}
          style={{...S.btn("sm"),background:"#f1f5f9",color:"#334155",display:"flex",alignItems:"center",gap:6}}>
          ← Quay lại
        </button>
        <div>
          <div style={{fontSize:16,fontWeight:800,color:"#0f172a"}}>{selectedDevice.ten}
            <code style={{marginLeft:8,fontSize:12,background:"#eef2ff",padding:"2px 8px",borderRadius:6,color:"#4f46e5",fontWeight:700}}>{selectedDevice.ma}</code>
          </div>
          <div style={{fontSize:12,color:"#94a3b8",marginTop:2}}>
            {selectedDevice.phongBan} {selectedDevice.nguoiDung&&`· ${selectedDevice.nguoiDung}`}
            {selectedDevice.nhanHieu&&` · ${selectedDevice.nhanHieu}`}
          </div>
        </div>
      </div>

      {/* DEVICE STATS ROW */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
        {[
          {label:"Tổng phiếu",    val:devTickets.length,         color:"#6366f1",bg:"#eef2ff",icon:"📋"},
          {label:"Hoàn thành",    val:devTickets.filter(t=>t.trangThai==="Hoàn thành").length, color:"#10b981",bg:"#f0fdf4",icon:"✅"},
          {label:"Đang mở",       val:devTickets.filter(t=>["Chờ xử lý","Đang xử lý"].includes(t.trangThai)).length, color:"#f59e0b",bg:"#fffbeb",icon:"⏳"},
          {label:"Năm sử dụng",   val:selectedDevice.nam||"—",   color:"#8b5cf6",bg:"#f5f3ff",icon:"📅"},
        ].map((s,i)=>(
          <div key={i} style={{...S.card,padding:"14px 16px",display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:40,height:40,borderRadius:10,background:s.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{s.icon}</div>
            <div>
              <div style={{fontSize:10.5,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.4px"}}>{s.label}</div>
              <div style={{fontSize:22,fontWeight:800,color:s.color}}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* TIMELINE */}
      <div style={{...S.card,padding:"20px 24px"}}>
        <div style={{fontSize:14,fontWeight:800,color:"#0f172a",marginBottom:16}}>📜 Lịch sử sửa chữa</div>

        {devTickets.length===0 ? (
          <div style={{textAlign:"center",padding:"40px 0",color:"#94a3b8"}}>
            <div style={{fontSize:36}}>🎉</div>
            <div style={{fontSize:14,fontWeight:700,marginTop:8}}>Chưa có phiếu sửa chữa nào</div>
            <div style={{fontSize:12.5,marginTop:4}}>Thiết bị này chưa từng gửi yêu cầu sửa chữa</div>
          </div>
        ) : (
          <div style={{position:"relative"}}>
            {/* VERTICAL LINE */}
            <div style={{position:"absolute",left:19,top:0,bottom:0,width:2,background:"linear-gradient(180deg,#c7d2fe,#e2e8f0)",borderRadius:99}}/>

            {devTickets.map((t,i)=>{
              const meta = statusMeta[t.trangThai]||{color:"#94a3b8",bg:"#f1f5f9",icon:"📋"};
              return (
                <div key={t.id} style={{display:"flex",gap:16,marginBottom:i<devTickets.length-1?20:0}}>
                  {/* CIRCLE */}
                  <div style={{
                    width:38,height:38,borderRadius:"50%",
                    background:meta.bg,border:`2px solid ${meta.color}`,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:16,flexShrink:0,zIndex:1,
                    boxShadow:`0 0 0 4px #fff`,
                  }}>{meta.icon}</div>

                  {/* CONTENT */}
                  <div style={{flex:1,background:"#f8fafc",borderRadius:12,padding:"14px 16px",border:"1px solid #e2e8f0",marginTop:4}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                      <div>
                        <code style={{fontSize:11,background:"#eef2ff",padding:"2px 7px",borderRadius:5,color:"#4f46e5",fontWeight:700}}>{t.id}</code>
                        <span style={{marginLeft:8,fontSize:13.5,fontWeight:700,color:"#0f172a"}}>{t.tieuDe||"—"}</span>
                      </div>
                      <span style={{
                        fontSize:11.5,fontWeight:700,padding:"3px 10px",borderRadius:99,
                        color:meta.color,background:meta.bg,border:`1px solid ${meta.color}33`,flexShrink:0,marginLeft:8
                      }}>{t.trangThai}</span>
                    </div>

                    <div style={{display:"flex",gap:16,fontSize:12,color:"#64748b",flexWrap:"wrap",marginBottom:t.moTa||t.trieuChung?.length||t.ghiChuIT?8:0}}>
                      {t.ngayGui&&<span>📅 Gửi: <strong style={{color:"#334155"}}>{t.ngayGui}</strong></span>}
                      {t.ngayXuLy&&<span>✅ Xử lý: <strong style={{color:"#10b981"}}>{t.ngayXuLy}</strong></span>}
                      {t.nguoiGui&&<span>👤 {t.nguoiGui}</span>}
                      {t.thoiGianHuHong&&<span>⏱️ {t.thoiGianHuHong}</span>}
                    </div>

                    {t.trieuChung?.length>0 && (
                      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:6}}>
                        {t.trieuChung.map(tc=>(
                          <span key={tc} style={{fontSize:11,padding:"2px 8px",background:"#eef2ff",color:"#4f46e5",borderRadius:99,fontWeight:600}}>{tc}</span>
                        ))}
                      </div>
                    )}
                    {t.moTa&&(
                      <div style={{fontSize:12.5,color:"#475569",background:"#fff",borderRadius:8,padding:"8px 10px",border:"1px solid #e2e8f0",lineHeight:1.6}}>
                        {t.moTa}
                      </div>
                    )}
                    {t.ghiChuIT&&(
                      <div style={{marginTop:8,fontSize:12,color:"#0369a1",background:"#f0f9ff",borderRadius:8,padding:"8px 10px",border:"1px solid #bae6fd"}}>
                        🔧 <strong>IT ghi chú:</strong> {t.ghiChuIT}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function ReportsPage() {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"60vh",gap:16}}>
      <div style={{fontSize:56}}>🚧</div>
      <div style={{fontSize:18,fontWeight:800,color:"#334155"}}>Đang xây dựng</div>
      <div style={{fontSize:13,color:"#94a3b8",textAlign:"center",maxWidth:320,lineHeight:1.6}}>
        Tính năng Báo cáo đang được phát triển.<br/>Sẽ sớm có trong phiên bản tiếp theo.
      </div>
    </div>
  );
}

function ComingSoon({name}) {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"60vh",color:"#94a3b8"}}>
      <div style={{fontSize:48,marginBottom:12}}>🚧</div>
      <div style={{fontSize:16,fontWeight:700}}>Tính năng đang phát triển</div>
      <div style={{fontSize:13,marginTop:4}}>{name}</div>
    </div>
  );
}


/* ════════════════════════════════════════════════════════
   QUẢN LÝ PHÒNG BAN
   ════════════════════════════════════════════════════════ */

const LOAI_DON_VI = ["Ban lãnh đạo","Phòng chức năng","Khoa lâm sàng","Khoa cận lâm sàng","Khoa dược"];

const deptColors = [
  "#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6",
  "#ec4899","#14b8a6","#f97316","#3b82f6","#84cc16","#06b6d4","#a855f7","#e11d48"
];

function DeptsPage({depts, setDepts, devices, user, catalog}) {
  const [view, setView] = useState("list");
  const [selectedDept, setSelectedDept] = useState(null);
  const [deptModal, setDeptModal] = useState(null);
  const [search, setSearch] = useState("");
  const [filterLoai, setFilterLoai] = useState("");
  const [confirm, setConfirm] = useState(null);

  // ── TABLE SORT & RESIZE (dept detail) ──
  const DEPT_COLS = ["stt","ma","ten","nhanHieu","serial","nam","nguoiDung","ghiChu"];
  const DEPT_COL_DEFAULTS = {stt:48,ma:88,ten:180,nhanHieu:120,serial:130,nam:68,nguoiDung:120,ghiChu:160};
  const DEPT_HEADERS = [
    {key:"stt",      label:"STT"},
    {key:"ma",       label:"Mã QL"},
    {key:"ten",      label:"Tên thiết bị"},
    {key:"nhanHieu", label:"Nhãn hiệu"},
    {key:"serial",   label:"Serial"},
    {key:"nam",      label:"Năm SD"},
    {key:"nguoiDung",label:"Người dùng"},
    {key:"ghiChu",   label:"Ghi chú"},
  ];
  const [dColWidths, setDColWidths] = useState(DEPT_COL_DEFAULTS);
  const [dSortCol, setDSortCol] = useState(null);
  const [dSortDir, setDSortDir] = useState("asc");
  const dResizing = useRef(null);

  const handleDSort = (col) => {
    if(col==="stt") return;
    if(dSortCol===col) setDSortDir(d=>d==="asc"?"desc":"asc");
    else { setDSortCol(col); setDSortDir("asc"); }
  };
  const startDResize = (e, col) => {
    e.preventDefault(); e.stopPropagation();
    const startX=e.clientX, startW=dColWidths[col];
    dResizing.current=col;
    const onMove=(ev)=>setDColWidths(prev=>({...prev,[col]:Math.max(40,startW+ev.clientX-startX)}));
    const onUp=()=>{ dResizing.current=null; window.removeEventListener("mousemove",onMove); window.removeEventListener("mouseup",onUp); };
    window.addEventListener("mousemove",onMove);
    window.addEventListener("mouseup",onUp);
  };

  const filtered = useMemo(()=>depts.filter(d=>{
    if(filterLoai && d.loai!==filterLoai) return false;
    if(search){const q=search.toLowerCase(); return d.ten.toLowerCase().includes(q)||(d.truongKhoa||"").toLowerCase().includes(q);}
    return true;
  }),[depts,search,filterLoai]);

  const nextDeptId = () => Math.max(0,...depts.map(d=>d.id))+1;

  const saveDept = (d) => {
    const id = deptModal.mode==="add" ? nextDeptId() : d.id;
    const clean = Object.fromEntries(Object.entries({...d,id}).map(([k,v])=>[k,v??'']));
    setDoc(doc(db,'depts',String(id)), clean);
    if(selectedDept?.id===id) setSelectedDept({...selectedDept,...d});
    setDeptModal(null);
  };

  const deleteDept = (id) => {
    deleteDoc(doc(db,'depts',String(id)));
    if(selectedDept?.id===id){ setView("list"); setSelectedDept(null); }
    setConfirm(null);
  };

  /* ── DETAIL VIEW ── */
  if(view==="detail" && selectedDept) {
    const dept = depts.find(d=>d.id===selectedDept.id)||selectedDept;
    const deptDevices = devices.filter(d=>d.phongBan===dept.ten);
    const color = deptColors[(dept.id-1)%deptColors.length];

    // Count by device type prefix
    const byType = deptDevices.reduce((acc,d)=>{
      const k=d.ma.substring(0,2); acc[k]=(acc[k]||0)+1; return acc;
    },{});

    return (
      <div>
        {/* BREADCRUMB */}
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16,fontSize:13}}>
          <span style={{color:"#6366f1",cursor:"pointer",fontWeight:600}} onClick={()=>{setView("list");setSelectedDept(null);}}>
            🏢 Phòng Ban
          </span>
          <span style={{color:"#d1d5db"}}>›</span>
          <span style={{color:"#0f172a",fontWeight:700}}>{dept.ten}</span>
        </div>

        {/* DEPT HEADER */}
        <div style={{...S.card,padding:"22px 26px",marginBottom:18,background:`linear-gradient(135deg,${color}12,${color}06)`,border:`1.5px solid ${color}28`,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",right:-24,top:-24,width:130,height:130,borderRadius:"50%",background:`${color}0d`}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16}}>
            <div style={{display:"flex",gap:16,alignItems:"flex-start"}}>
              <div style={{width:56,height:56,borderRadius:15,background:color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0,boxShadow:`0 4px 16px ${color}40`}}>🏥</div>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:5}}>
                  <div style={{fontSize:20,fontWeight:800,color:"#0f172a"}}>{dept.ten}</div>
                  <span style={{fontSize:11,fontWeight:700,padding:"2px 9px",borderRadius:99,background:`${color}1a`,color}}>{dept.loai}</span>
                </div>

              </div>
            </div>
            <div style={{display:"flex",gap:8,flexShrink:0}}>
              <button style={{...S.btn("sm"),background:"#f1f5f9",color:"#6366f1",fontWeight:700}} onClick={()=>setDeptModal({mode:"edit",dept:{...dept}})}>✏️ Chỉnh sửa</button>
              {user.role==="admin"&&<button style={{...S.btn("sm"),background:"#fef2f2",color:"#ef4444",fontWeight:700}} onClick={()=>setConfirm({id:dept.id,name:dept.ten})}>🗑️</button>}
            </div>
          </div>

          {/* MINI STATS */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginTop:18,paddingTop:16,borderTop:`1px solid ${color}1a`}}>
            {[
              {icon:"🖥️",val:deptDevices.length,label:"Tổng thiết bị"},
              {icon:"🖨️",val:deptDevices.filter(d=>d.ma.startsWith("MI")).length,label:"Máy in"},
              {icon:"💻",val:deptDevices.filter(d=>["MT","LT"].some(p=>d.ma.startsWith(p))).length,label:"Máy tính"},
              {icon:"🔋",val:deptDevices.filter(d=>!["MI","MT","LT"].some(p=>d.ma.startsWith(p))).length,label:"Thiết bị khác"},
            ].map((s,i)=>(
              <div key={i} style={{textAlign:"center"}}>
                <div style={{fontSize:22,fontWeight:800,color}}>{s.val}</div>
                <div style={{fontSize:11,color:"#94a3b8",marginTop:2}}>{s.icon} {s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* DEVICE TYPE BADGES */}
        {Object.keys(byType).length>0 && (
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
            {Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([k,v])=>(
              <span key={k} style={{...S.badge(k),fontSize:12,padding:"4px 12px"}}>
                {(catalog||[]).find(c=>c.prefix===k)?.ten||LOAI_TB[k]||k}: <strong>{v}</strong>
              </span>
            ))}
          </div>
        )}

        {/* DEVICES TABLE */}
        <div style={S.card}>
          <div style={{padding:"16px 20px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #f1f5f9"}}>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>🖥️ Danh sách thiết bị CNTT</div>
              <div style={{fontSize:11,color:"#94a3b8",marginTop:1}}>{deptDevices.length} thiết bị đang quản lý tại {dept.ten}</div>
            </div>
          </div>
          {deptDevices.length===0 ? (
            <div style={{padding:"48px",textAlign:"center",color:"#94a3b8"}}>
              <div style={{fontSize:40,marginBottom:10}}>🖥️</div>
              <div style={{fontSize:14,fontWeight:600}}>Chưa có thiết bị nào được gán</div>
              <div style={{fontSize:12,marginTop:4}}>Vào mục Quản Lý Thiết Bị để thêm</div>
            </div>
          ):(()=>{
            const dSorted = dSortCol
              ? [...deptDevices].sort((a,b)=>{
                  let va=a[dSortCol]??"", vb=b[dSortCol]??"";
                  if(dSortCol==="nam"){va=Number(va)||0;vb=Number(vb)||0;}
                  else{va=String(va).toLowerCase();vb=String(vb).toLowerCase();}
                  if(va<vb)return dSortDir==="asc"?-1:1;
                  if(va>vb)return dSortDir==="asc"?1:-1;
                  return 0;
                })
              : deptDevices;
            const dThStyle = (col) => ({
              ...S.th,
              position:"relative", userSelect:"none",
              width:dColWidths[col], minWidth:dColWidths[col], maxWidth:dColWidths[col],
              cursor:col==="stt"?"default":"pointer", whiteSpace:"nowrap", overflow:"hidden",
              background:dSortCol===col?"#e8eaff":"#f8fafc",
            });
            return (
              <div style={{overflowX:"auto"}}>
                <table style={{borderCollapse:"collapse",tableLayout:"fixed",width:Object.values(dColWidths).reduce((a,b)=>a+b,0)}}>
                  <colgroup>{DEPT_HEADERS.map(h=><col key={h.key} style={{width:dColWidths[h.key]}}/>)}</colgroup>
                  <thead><tr>
                    {DEPT_HEADERS.map(h=>(
                      <th key={h.key} style={dThStyle(h.key)} onClick={()=>handleDSort(h.key)}>
                        <span style={{display:"flex",alignItems:"center",gap:2,overflow:"hidden",textOverflow:"ellipsis"}}>
                          {h.label}
                          {h.key!=="stt" && (
                            dSortCol===h.key
                              ? <span style={{fontSize:11,color:"#6366f1",marginLeft:2}}>{dSortDir==="asc"?"▲":"▼"}</span>
                              : <span style={{opacity:0.25,fontSize:10,marginLeft:2}}>⇅</span>
                          )}
                        </span>
                        {h.key!=="stt" && (
                          <div
                            onMouseDown={e=>startDResize(e,h.key)}
                            onClick={e=>e.stopPropagation()}
                            style={{position:"absolute",right:0,top:0,bottom:0,width:6,cursor:"col-resize",zIndex:10,borderRight:"2px solid transparent",transition:"border-color .15s"}}
                            onMouseEnter={e=>e.currentTarget.style.borderRightColor="#6366f1"}
                            onMouseLeave={e=>e.currentTarget.style.borderRightColor="transparent"}
                          />
                        )}
                      </th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {dSorted.map((d,i)=>(
                      <tr key={d.id} onMouseEnter={e=>e.currentTarget.style.background="#fafbff"} onMouseLeave={e=>e.currentTarget.style.background=""}>
                        <td style={{...S.td,color:"#94a3b8",fontSize:11,textAlign:"center"}}>{i+1}</td>
                        <td style={{...S.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}><code style={{fontSize:11,background:"#f1f5f9",padding:"2px 6px",borderRadius:4,fontWeight:700,color:"#334155"}}>{d.ma}</code></td>
                        <td style={{...S.td,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.ten}>{d.ten}</td>
                        <td style={{...S.td,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.nhanHieu||"—"}</td>
                        <td style={{...S.td,fontSize:11,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.serial}>{d.serial||<span style={{color:"#fca5a5",fontStyle:"italic"}}>Chưa có</span>}</td>
                        <td style={{...S.td,textAlign:"center"}}>{d.nam||<span style={{color:"#d1d5db"}}>—</span>}</td>
                        <td style={{...S.td,fontSize:12,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.nguoiDung||"—"}</td>
                        <td style={{...S.td,fontSize:11,color:"#64748b",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={d.ghiChu||""}>{d.ghiChu||<span style={{color:"#d1d5db"}}>—</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>

        {deptModal && <DeptModal modal={deptModal} onSave={saveDept} onClose={()=>setDeptModal(null)}/>}
        {confirm && <ConfirmDialog name={confirm.name} onConfirm={()=>deleteDept(confirm.id)} onCancel={()=>setConfirm(null)}/>}
      </div>
    );
  }

  /* ── LIST VIEW ── */
  return (
    <div>
      {/* SUMMARY STATS */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:18}}>
        {[
          {icon:"🏢",label:"Tổng đơn vị",val:depts.length,color:"#6366f1",bg:"#eef2ff"},
          {icon:"🏥",label:"Khoa lâm sàng",val:depts.filter(d=>d.loai.includes("lâm sàng")).length,color:"#10b981",bg:"#f0fdf4"},
          {icon:"🏛️",label:"Phòng chức năng",val:depts.filter(d=>d.loai.includes("chức năng")||d.loai.includes("lãnh đạo")).length,color:"#3b82f6",bg:"#eff6ff"},
          {icon:"🖥️",label:"Tổng thiết bị",val:devices.length,color:"#f59e0b",bg:"#fffbeb"},
        ].map((s,i)=>(
          <div key={i} style={{...S.card,padding:"16px 18px",display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:46,height:46,borderRadius:12,background:s.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{s.icon}</div>
            <div>
              <div style={{fontSize:10.5,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px"}}>{s.label}</div>
              <div style={{fontSize:24,fontWeight:800,color:s.color}}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* TOOLBAR */}
      <div style={{...S.card,padding:"12px 16px",marginBottom:16,display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
        <input style={{...S.input,flex:1,minWidth:200}} placeholder="🔍 Tìm tên phòng ban, trưởng đơn vị..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <select style={S.select} value={filterLoai} onChange={e=>setFilterLoai(e.target.value)}>
          <option value="">Tất cả loại đơn vị</option>
          {LOAI_DON_VI.map(l=><option key={l}>{l}</option>)}
        </select>
        <div style={{fontSize:12,color:"#94a3b8",whiteSpace:"nowrap"}}>{filtered.length} đơn vị</div>
        {user.role==="admin"&&(
          <button style={{...S.btn(),background:"#6366f1",color:"#fff",whiteSpace:"nowrap"}} onClick={()=>setDeptModal({mode:"add",dept:{ten:"",loai:LOAI_DON_VI[0],truongKhoa:"",dienThoai:"",email:"",ghiChu:""}})}>
            + Thêm phòng ban
          </button>
        )}
      </div>

      {/* DEPT GRID */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:14}}>
        {filtered.map(d=>{
          const color = deptColors[(d.id-1)%deptColors.length];
          const deptDev = devices.filter(x=>x.phongBan===d.ten);
          const byT = deptDev.reduce((acc,x)=>{const k=x.ma.substring(0,2);acc[k]=(acc[k]||0)+1;return acc;},{});
          return (
            <div key={d.id} style={{...S.card,padding:0,overflow:"hidden",cursor:"pointer",transition:"all .18s",border:`1.5px solid ${color}22`}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 8px 24px ${color}1e`;}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}
              onClick={()=>{setSelectedDept(d);setView("detail");}}>
              <div style={{height:4,background:`linear-gradient(90deg,${color},${color}77)`}}/>
              <div style={{padding:"16px 18px"}}>
                {/* HEADER */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{display:"flex",gap:12,alignItems:"center",flex:1,minWidth:0}}>
                    <div style={{width:48,height:48,borderRadius:14,background:`linear-gradient(135deg,${color},${color}99)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0,boxShadow:`0 4px 12px ${color}33`}}>🏥</div>
                    <div style={{minWidth:0}}>
                      <div style={{fontSize:15,fontWeight:800,color:"#0f172a",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.ten}</div>
                      <span style={{fontSize:10.5,fontWeight:600,padding:"2px 9px",borderRadius:99,background:`${color}18`,color,display:"inline-block",marginTop:3}}>{d.loai}</span>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:5,flexShrink:0,marginLeft:8}} onClick={e=>e.stopPropagation()}>
                    <button style={{...S.btn("sm"),background:"#f1f5f9",color:"#6366f1",padding:"4px 8px"}} onClick={()=>setDeptModal({mode:"edit",dept:{...d}})}>✏️</button>
                    {user.role==="admin"&&<button style={{...S.btn("sm"),background:"#fef2f2",color:"#ef4444",padding:"4px 8px"}} onClick={()=>setConfirm({id:d.id,name:d.ten})}>🗑️</button>}
                  </div>
                </div>

                {/* BOTTOM STAT */}
                <div style={{marginTop:16,paddingTop:14,borderTop:`1px solid ${color}18`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:deptDev.length>0?color:"#d1d5db"}}/>
                    <span style={{fontSize:12,color:"#94a3b8",fontWeight:500}}>Tổng thiết bị CNTT</span>
                  </div>
                  <div style={{fontSize:26,fontWeight:800,color:deptDev.length>0?color:"#d1d5db",lineHeight:1}}>{deptDev.length}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {deptModal && <DeptModal modal={deptModal} onSave={saveDept} onClose={()=>setDeptModal(null)}/>}
      {confirm && <ConfirmDialog name={confirm.name} onConfirm={()=>deleteDept(confirm.id)} onCancel={()=>setConfirm(null)}/>}
    </div>
  );
}

/* ── DEPT MODAL ── */
function DeptModal({modal, onSave, onClose}) {
  const [form, setForm] = useState(modal.dept||{ten:"",loai:LOAI_DON_VI[0],truongKhoa:"",dienThoai:"",email:"",ghiChu:""});
  const f=(k,v)=>setForm(p=>({...p,[k]:v}));
  const isAdd = modal.mode==="add";
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999}}>
      <div style={{...S.card,width:520,padding:"28px 32px"}}>
        <div style={{fontSize:16,fontWeight:800,color:"#0f172a",marginBottom:20}}>
          {isAdd?"🏢 Thêm phòng ban / khoa mới":"✏️ Chỉnh sửa thông tin đơn vị"}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:13}}>
          <div style={{gridColumn:"1/-1"}}>
            <FLabel>Tên phòng ban / khoa *</FLabel>
            <input style={S.input} value={form.ten} onChange={e=>f("ten",e.target.value)} placeholder="VD: Khoa Nội tổng hợp..."/>
          </div>
          <div>
            <FLabel>Loại đơn vị *</FLabel>
            <select style={{...S.select,width:"100%"}} value={form.loai} onChange={e=>f("loai",e.target.value)}>
              {LOAI_DON_VI.map(l=><option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <FLabel>Trưởng khoa / phòng</FLabel>
            <input style={S.input} value={form.truongKhoa} onChange={e=>f("truongKhoa",e.target.value)} placeholder="Họ tên trưởng đơn vị..."/>
          </div>
          <div>
            <FLabel>Số điện thoại</FLabel>
            <input style={S.input} value={form.dienThoai} onChange={e=>f("dienThoai",e.target.value)} placeholder="09xx xxx xxx"/>
          </div>
          <div>
            <FLabel>Email đơn vị</FLabel>
            <input style={S.input} value={form.email} onChange={e=>f("email",e.target.value)} placeholder="email@benhvien.vn"/>
          </div>
          <div style={{gridColumn:"1/-1"}}>
            <FLabel>Ghi chú</FLabel>
            <textarea style={{...S.input,height:68,resize:"vertical"}} value={form.ghiChu} onChange={e=>f("ghiChu",e.target.value)} placeholder="Mô tả chức năng, nhiệm vụ..."/>
          </div>
        </div>
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
          <button style={{...S.btn(),background:"#f1f5f9",color:"#64748b"}} onClick={onClose}>Hủy</button>
          <button style={{...S.btn(),background:"#6366f1",color:"#fff"}} onClick={()=>{if(!form.ten.trim()){alert("Vui lòng nhập tên đơn vị");return;}onSave(form);}}>
            💾 {isAdd?"Tạo mới":"Lưu thay đổi"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── CONFIRM DIALOG ── */
function ConfirmDialog({name, onConfirm, onCancel}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1100}}>
      <div style={{...S.card,width:380,padding:"28px 32px",textAlign:"center"}}>
        <div style={{fontSize:40,marginBottom:12}}>🗑️</div>
        <div style={{fontSize:16,fontWeight:800,color:"#0f172a",marginBottom:8}}>Xác nhận xóa</div>
        <div style={{fontSize:13,color:"#64748b",marginBottom:20,lineHeight:1.6}}>
          Bạn có chắc muốn xóa phòng ban <strong style={{color:"#0f172a"}}>"{name}"</strong>?<br/>
          <span style={{fontSize:12}}>Hành động này không thể hoàn tác.</span>
        </div>
        <div style={{display:"flex",gap:10,justifyContent:"center"}}>
          <button style={{...S.btn(),background:"#f1f5f9",color:"#64748b",minWidth:100}} onClick={onCancel}>Hủy bỏ</button>
          <button style={{...S.btn(),background:"#ef4444",color:"#fff",minWidth:100}} onClick={onConfirm}>🗑️ Xóa</button>
        </div>
      </div>
    </div>
  );
}

function FLabel({children}) {
  return <div style={{fontSize:11,fontWeight:700,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>{children}</div>;
}

/* ════════════════════════════════════════════════════════
   CÀI ĐẶT HỆ THỐNG — DANH MỤC THIẾT BỊ
   ════════════════════════════════════════════════════════ */

function SettingsPage({catalog, setCatalog, devices, user}) {
  const [activeTab, setActiveTab] = useState("catalog");
  const [modal, setModal]         = useState(null); // null | {mode, item?}
  const [confirmDel, setConfirmDel] = useState(null);
  const [toast, setToast]         = useState(null);

  const showToast = (msg, type="success") => {
    setToast({msg, type});
    setTimeout(()=>setToast(null), 2800);
  };

  const nextId = () => Math.max(0, ...catalog.map(c=>c.id)) + 1;

  const saveCatalog = (item) => {
    if(modal.mode === "add") {
      // Kiểm tra prefix hoặc tên trùng
      if(catalog.some(c=>c.ten.toLowerCase()===item.ten.toLowerCase())) {
        alert(`Tên thiết bị "${item.ten}" đã tồn tại trong danh mục.`); return;
      }
      const id = nextId();
      setDoc(doc(db,'catalog',String(id)), {...item,id});
      showToast(`Đã thêm loại thiết bị "${item.ten}" vào danh mục.`);
    } else {
      setDoc(doc(db,'catalog',String(item.id)), item);
      showToast(`Đã cập nhật "${item.ten}" thành công.`);
    }
    setModal(null);
  };

  const deleteCatalog = (id) => {
    const item = catalog.find(c=>c.id===id);
    const usedCount = devices.filter(d=>d.ma.startsWith(item.prefix)).length;
    if(usedCount > 0) {
      alert(`Không thể xóa — có ${usedCount} thiết bị đang dùng tiền tố "${item.prefix}". Hãy đổi tiền tố hoặc chuyển thiết bị sang loại khác trước.`);
      setConfirmDel(null); return;
    }
    deleteDoc(doc(db,'catalog',String(id)));
    showToast(`Đã xóa loại thiết bị "${item.ten}".`, "warn");
    setConfirmDel(null);
  };

  // Nhóm các loại theo prefix
  const prefixGroups = catalog.reduce((acc,c)=>{
    if(!acc[c.prefix]) acc[c.prefix]=[];
    acc[c.prefix].push(c.ten);
    return acc;
  },{});

  const tabs = [
    {key:"catalog", icon:"📦", label:"Danh Mục Thiết Bị"},
    {key:"about",   icon:"ℹ️",  label:"Thông Tin Hệ Thống"},
  ];

  return (
    <div>
      {/* TOAST */}
      {toast && (
        <div style={{position:"fixed",top:22,right:24,zIndex:2000,padding:"12px 20px",borderRadius:10,
          background:toast.type==="success"?"#f0fdf4":"#fffbeb",
          border:`1px solid ${toast.type==="success"?"#86efac":"#fde68a"}`,
          color:toast.type==="success"?"#166534":"#92400e",
          fontSize:13,fontWeight:600,boxShadow:"0 4px 20px rgba(0,0,0,0.12)",display:"flex",alignItems:"center",gap:8}}>
          {toast.type==="success"?"✅":"⚠️"} {toast.msg}
        </div>
      )}

      {/* PAGE HEADER */}
      <div style={{...S.card,padding:"20px 24px",marginBottom:18,background:"linear-gradient(135deg,#0f172a,#1e293b)",border:"none"}}>
        <div style={{color:"#a5b4fc",fontSize:11,fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",marginBottom:4}}>HỆ THỐNG</div>
        <div style={{color:"#fff",fontSize:20,fontWeight:800}}>⚙️ Cài Đặt Hệ Thống</div>
        <div style={{color:"#64748b",fontSize:12,marginTop:4}}>
          Quản lý danh mục, cấu hình hệ thống quản lý tài sản CNTT
        </div>
      </div>

      {/* TABS */}
      <div style={{display:"flex",gap:4,background:"#f1f5f9",padding:4,borderRadius:10,width:"fit-content",marginBottom:18}}>
        {tabs.map(t=>(
          <div key={t.key} onClick={()=>setActiveTab(t.key)}
            style={{padding:"8px 20px",borderRadius:7,fontSize:13,fontWeight:600,cursor:"pointer",
              background:activeTab===t.key?"#fff":"transparent",
              color:activeTab===t.key?"#6366f1":"#64748b",
              boxShadow:activeTab===t.key?"0 1px 4px rgba(0,0,0,0.1)":"none",transition:"all .15s"}}>
            {t.icon} {t.label}
          </div>
        ))}
      </div>

      {/* ── TAB: DANH MỤC THIẾT BỊ ── */}
      {activeTab==="catalog" && (
        <div>
          {/* INFO BANNER — giải thích cơ chế cho user */}
          <div style={{...S.card,padding:"14px 18px",marginBottom:16,background:"#eff6ff",border:"1.5px solid #bfdbfe",display:"flex",gap:14,alignItems:"flex-start"}}>
            <div style={{fontSize:22,flexShrink:0}}>💡</div>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:"#1e40af",marginBottom:4}}>Danh mục này điều khiển dropdown "Tên thiết bị" khi thêm thiết bị mới</div>
              <div style={{fontSize:12,color:"#1d4ed8",lineHeight:1.7}}>
                • Mỗi <strong>Loại thiết bị</strong> có một <strong>Tiền tố mã (Prefix)</strong> — ví dụ <code style={{background:"#dbeafe",padding:"1px 5px",borderRadius:4}}>MI</code> → mã tự sinh <code style={{background:"#dbeafe",padding:"1px 5px",borderRadius:4}}>MI001, MI002...</code><br/>
                • Nhiều loại thiết bị <strong>có thể dùng chung prefix</strong> — ví dụ "Máy tính để bàn" và "Màn hình" đều dùng <code style={{background:"#dbeafe",padding:"1px 5px",borderRadius:4}}>MT</code><br/>
                • Khi thêm loại mới tại đây → <strong>xuất hiện ngay</strong> trong dropdown ở trang Quản Lý Thiết Bị<br/>
                • Không thể xóa loại đang có thiết bị sử dụng
              </div>
            </div>
          </div>

          {/* TOOLBAR */}
          <div style={{...S.card,padding:"12px 16px",marginBottom:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <span style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>📦 Danh mục loại thiết bị</span>
              <span style={{fontSize:12,color:"#94a3b8",marginLeft:10}}>{catalog.length} loại · {Object.keys(prefixGroups).length} prefix</span>
            </div>
            {user.role==="admin" && (
              <button style={{...S.btn(),background:"#6366f1",color:"#fff"}}
                onClick={()=>setModal({mode:"add",item:{ten:"",prefix:"",moTa:""}})}>
                + Thêm loại thiết bị mới
              </button>
            )}
          </div>

          {/* TABLE */}
          <div style={{...S.card,overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr>
                  {["STT","Tên loại thiết bị","Tiền tố mã","Mô tả / Ghi chú","Số TB hiện có","Mã sẽ sinh tiếp","Thao tác"].map(h=>(
                    <th key={h} style={S.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {catalog.map((c,i)=>{
                  const count = devices.filter(d=>d.ma.startsWith(c.prefix)).length;
                  const used  = devices.map(d=>d.ma).filter(ma=>ma.startsWith(c.prefix))
                                  .map(ma=>parseInt(ma.replace(c.prefix,""),10)).filter(n=>!isNaN(n));
                  const nextNum = used.length>0 ? Math.max(...used)+1 : 1;
                  const nextMa  = c.prefix + String(nextNum).padStart(3,"0");
                  return (
                    <tr key={c.id}
                      onMouseEnter={e=>e.currentTarget.style.background="#fafbff"}
                      onMouseLeave={e=>e.currentTarget.style.background=""}>
                      <td style={{...S.td,color:"#94a3b8",fontSize:11,width:40}}>{i+1}</td>
                      <td style={S.td}>
                        <div style={{fontWeight:700,color:"#0f172a",fontSize:13}}>{c.ten}</div>
                      </td>
                      <td style={{...S.td,textAlign:"center"}}>
                        <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",
                          background: typeColor[c.prefix]?"":  "#6366f115",
                          color: typeColor[c.prefix]||"#6366f1",
                          border:`1.5px solid ${typeColor[c.prefix]||"#6366f1"}40`,
                          fontWeight:800,fontSize:13,padding:"3px 12px",borderRadius:7,
                          letterSpacing:"1px",fontFamily:"monospace"}}>
                          {c.prefix}
                        </span>
                      </td>
                      <td style={{...S.td,fontSize:12,color:"#64748b"}}>{c.moTa||"—"}</td>
                      <td style={{...S.td,textAlign:"center"}}>
                        <span style={{fontSize:15,fontWeight:800,color:count>0?"#6366f1":"#d1d5db"}}>{count}</span>
                        {count>0 && <span style={{fontSize:10,color:"#94a3b8",display:"block"}}>thiết bị</span>}
                      </td>
                      <td style={S.td}>
                        <code style={{fontSize:12,background:"#f1f5f9",padding:"3px 9px",borderRadius:5,
                          fontWeight:700,color:"#334155",letterSpacing:"0.5px"}}>
                          {nextMa}
                        </code>
                      </td>
                      <td style={S.td}>
                        {user.role==="admin" ? (
                          <div style={{display:"flex",gap:6}}>
                            <button style={{...S.btn("sm"),background:"#eff6ff",color:"#3b82f6"}}
                              onClick={()=>setModal({mode:"edit",item:{...c}})}>✏️ Sửa</button>
                            <button style={{...S.btn("sm"),background:"#fef2f2",color:"#ef4444"}}
                              onClick={()=>setConfirmDel(c)}>🗑️</button>
                          </div>
                        ) : (
                          <span style={{fontSize:11,color:"#d1d5db"}}>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* PREFIX SUMMARY */}
            <div style={{padding:"14px 18px",borderTop:"1px solid #f1f5f9",background:"#fafbff"}}>
              <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:8}}>
                Tổng hợp theo Prefix
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {Object.entries(prefixGroups).map(([prefix, names])=>(
                  <div key={prefix} style={{background:"#fff",border:"1.5px solid #e2e8f0",borderRadius:9,padding:"7px 12px",
                    display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontFamily:"monospace",fontWeight:800,fontSize:13,
                      color:typeColor[prefix]||"#6366f1",background:typeBg[prefix]||"#eef2ff",
                      padding:"2px 8px",borderRadius:5}}>{prefix}</span>
                    <div>
                      <div style={{fontSize:11,color:"#334155",fontWeight:600}}>{names.join(", ")}</div>
                      <div style={{fontSize:10,color:"#94a3b8"}}>
                        {devices.filter(d=>d.ma.startsWith(prefix)).length} thiết bị đang dùng
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: THÔNG TIN HỆ THỐNG ── */}
      {activeTab==="about" && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          {[
            {icon:"🖥️",label:"Tổng thiết bị quản lý",val:devices.length,color:"#6366f1"},
            {icon:"📦",label:"Loại thiết bị trong danh mục",val:catalog.length,color:"#10b981"},
            {icon:"🔤",label:"Số prefix mã đang dùng",val:Object.keys(prefixGroups).length,color:"#f59e0b"},
            {icon:"✅",label:"Thiết bị có đầy đủ thông tin",val:devices.filter(d=>d.serial&&d.nam).length,color:"#3b82f6"},
          ].map((s,i)=>(
            <div key={i} style={{...S.card,padding:"20px 22px",display:"flex",alignItems:"center",gap:16}}>
              <div style={{width:50,height:50,borderRadius:13,background:`${s.color}15`,
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{s.icon}</div>
              <div>
                <div style={{fontSize:11,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.5px"}}>{s.label}</div>
                <div style={{fontSize:28,fontWeight:800,color:s.color}}>{s.val}</div>
              </div>
            </div>
          ))}
          <div style={{...S.card,padding:"20px 22px",gridColumn:"1/-1"}}>
            <div style={{fontSize:13,fontWeight:800,color:"#0f172a",marginBottom:12}}>📋 Thông tin ứng dụng</div>
            {[
              ["Tên hệ thống","Quản Lý Tài Sản CNTT — Bệnh Viện"],
              ["Phiên bản","v1.0.0"],
              ["Xây dựng bởi","Bộ phận CNTT"],
              ["Nền tảng","React · In-memory State"],
              ["Tổng phòng ban/khoa","13 đơn vị"],
            ].map(([k,v])=>(
              <div key={k} style={{display:"flex",padding:"9px 0",borderBottom:"1px solid #f1f5f9",gap:20}}>
                <span style={{fontSize:12,color:"#94a3b8",fontWeight:600,width:160,flexShrink:0}}>{k}</span>
                <span style={{fontSize:12,color:"#334155",fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL THÊM/SỬA LOẠI THIẾT BỊ */}
      {modal && (
        <CatalogItemModal
          modal={modal}
          catalog={catalog}
          onSave={saveCatalog}
          onClose={()=>setModal(null)}
        />
      )}

      {/* CONFIRM XÓA */}
      {confirmDel && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1100}}>
          <div style={{...S.card,width:420,padding:"28px 32px",textAlign:"center"}}>
            <div style={{fontSize:40,marginBottom:12}}>🗑️</div>
            <div style={{fontSize:16,fontWeight:800,color:"#0f172a",marginBottom:8}}>Xác nhận xóa loại thiết bị</div>
            <div style={{fontSize:13,color:"#64748b",marginBottom:6,lineHeight:1.7}}>
              Xóa loại <strong style={{color:"#0f172a"}}>"{confirmDel.ten}"</strong> (prefix: <code style={{background:"#f1f5f9",padding:"1px 6px",borderRadius:4}}>{confirmDel.prefix}</code>)?
            </div>
            <div style={{fontSize:12,color:"#f59e0b",background:"#fffbeb",border:"1px solid #fde68a",borderRadius:8,padding:"8px 12px",marginBottom:20}}>
              ⚠️ Loại này sẽ biến mất khỏi dropdown khi thêm thiết bị. Thiết bị đã tồn tại không bị ảnh hưởng.
            </div>
            <div style={{display:"flex",gap:10,justifyContent:"center"}}>
              <button style={{...S.btn(),background:"#f1f5f9",color:"#64748b",minWidth:100}} onClick={()=>setConfirmDel(null)}>Hủy</button>
              <button style={{...S.btn(),background:"#ef4444",color:"#fff",minWidth:100}} onClick={()=>deleteCatalog(confirmDel.id)}>🗑️ Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── MODAL THÊM / SỬA LOẠI THIẾT BỊ ── */
function CatalogItemModal({modal, catalog, onSave, onClose}) {
  const isAdd = modal.mode==="add";
  const [form, setForm] = useState(modal.item || {ten:"",prefix:"",moTa:""});
  const [prefixErr, setPrefixErr] = useState("");
  const f = (k,v) => setForm(p=>({...p,[k]:v}));

  // Kiểm tra prefix hợp lệ: 2 chữ in hoa
  const validatePrefix = (val) => {
    const v = val.toUpperCase().replace(/[^A-Z]/g,"").slice(0,2);
    f("prefix", v);
    if(v.length>0 && v.length<2) setPrefixErr("Prefix phải gồm đúng 2 chữ cái.");
    else setPrefixErr("");
    return v;
  };

  // Xem trước mã sẽ sinh
  const previewMa = form.prefix.length===2
    ? form.prefix.toUpperCase() + "001"
    : "??001";

  const existingPrefixes = [...new Set(catalog.map(c=>c.prefix).filter(p=>p!==modal.item?.prefix))];
  const prefixIsShared = form.prefix.length===2 && existingPrefixes.includes(form.prefix.toUpperCase());

  const handleSave = () => {
    if(!form.ten.trim()) { alert("Vui lòng nhập tên loại thiết bị."); return; }
    if(form.prefix.length!==2) { alert("Tiền tố mã phải gồm đúng 2 chữ cái (A-Z)."); return; }
    onSave({...form, prefix:form.prefix.toUpperCase()});
  };

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
      <div style={{...S.card,width:520,padding:"28px 32px"}}>

        {/* HEADER */}
        <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:22}}>
          <div style={{width:46,height:46,borderRadius:12,background:"#eef2ff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>📦</div>
          <div>
            <div style={{fontSize:15,fontWeight:800,color:"#0f172a"}}>{isAdd?"Thêm loại thiết bị mới":"Chỉnh sửa loại thiết bị"}</div>
            <div style={{fontSize:12,color:"#94a3b8"}}>Loại mới sẽ xuất hiện ngay trong dropdown thêm thiết bị</div>
          </div>
        </div>

        {/* FORM */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>

          {/* TÊN LOẠI */}
          <div>
            <FLabel>Tên loại thiết bị *</FLabel>
            <input style={S.input} value={form.ten} onChange={e=>f("ten",e.target.value)}
              placeholder="VD: Máy chiếu, Router, Switch mạng..."/>
          </div>

          {/* PREFIX + PREVIEW */}
          <div>
            <FLabel>Tiền tố mã quản lý (Prefix) * — 2 chữ cái viết hoa</FLabel>
            <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
              <div style={{flex:1}}>
                <input
                  style={{...S.input, fontFamily:"monospace", fontWeight:800, fontSize:16,
                    letterSpacing:"4px", textTransform:"uppercase",
                    borderColor: prefixErr?"#fca5a5":prefixIsShared?"#fde68a":"#e2e8f0"}}
                  value={form.prefix}
                  onChange={e=>validatePrefix(e.target.value)}
                  placeholder="VD: MC"
                  maxLength={2}
                />
                {prefixErr && <div style={{fontSize:11,color:"#ef4444",marginTop:3}}>{prefixErr}</div>}
              </div>

              {/* PREVIEW MÃ */}
              <div style={{background:"#f8fafc",border:"1.5px solid #e2e8f0",borderRadius:8,padding:"8px 14px",textAlign:"center",flexShrink:0,minWidth:110}}>
                <div style={{fontSize:10,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",marginBottom:2}}>Mã sẽ sinh</div>
                <code style={{fontSize:15,fontWeight:800,color:form.prefix.length===2?"#6366f1":"#d1d5db",letterSpacing:"1px"}}>
                  {previewMa}
                </code>
              </div>
            </div>

            {/* CẢNH BÁO PREFIX DÙNG CHUNG */}
            {prefixIsShared && !prefixErr && (
              <div style={{marginTop:6,padding:"8px 12px",background:"#fffbeb",border:"1px solid #fde68a",borderRadius:7,fontSize:12,color:"#92400e"}}>
                ⚠️ Prefix <strong>{form.prefix.toUpperCase()}</strong> đã được dùng bởi:{" "}
                <strong>{catalog.filter(c=>c.prefix===form.prefix.toUpperCase()&&c.id!==modal.item?.id).map(c=>c.ten).join(", ")}</strong>.
                Các loại dùng chung prefix sẽ <strong>chia sẻ dãy số thứ tự</strong> — mã không bị trùng.
              </div>
            )}
          </div>

          {/* MÔ TẢ */}
          <div>
            <FLabel>Mô tả / Ghi chú</FLabel>
            <input style={S.input} value={form.moTa} onChange={e=>f("moTa",e.target.value)}
              placeholder="VD: Máy chiếu hội trường, projector..."/>
          </div>

          {/* QUICK REFERENCE — prefix đã có */}
          <div style={{background:"#f8fafc",borderRadius:8,padding:"10px 14px"}}>
            <div style={{fontSize:11,fontWeight:700,color:"#94a3b8",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.5px"}}>
              Prefix đã sử dụng trong hệ thống
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
              {[...new Set(catalog.map(c=>c.prefix))].map(p=>(
                <span key={p} style={{fontFamily:"monospace",fontWeight:700,fontSize:12,
                  background:typeColor[p]?"":  "#f1f5f9",
                  color:typeColor[p]||"#475569",
                  padding:"2px 8px",borderRadius:5,border:"1px solid #e2e8f0"}}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:22}}>
          <button style={{...S.btn(),background:"#f1f5f9",color:"#64748b"}} onClick={onClose}>Hủy</button>
          <button style={{...S.btn(),background:"#6366f1",color:"#fff"}} onClick={handleSave}>
            💾 {isAdd?"Thêm vào danh mục":"Lưu thay đổi"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   TICKET NOTIFICATION HUB
   Floating panel — hiển thị ticket "Chờ xử lý" mọi trang
   ════════════════════════════════════════════════════════ */

const priorityRing = {
  "Khẩn cấp": { bg:"#fef2f2", border:"#fca5a5", accent:"#dc2626", icon:"🚨", pulse:true  },
  "Cao":       { bg:"#fff7ed", border:"#fdba74", accent:"#ea580c", icon:"🔴", pulse:false },
  "Trung bình":{ bg:"#fffbeb", border:"#fde68a", accent:"#d97706", icon:"🟡", pulse:false },
  "Thấp":      { bg:"#f0fdf4", border:"#86efac", accent:"#16a34a", icon:"🟢", pulse:false },
};

function TicketNotificationHub({ tickets, minimized, onMinimize, onExpand, onAccept, onDismiss, onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [acceptingId, setAcceptingId] = useState(null);
  const count = tickets.length;

  // Reset index nếu tickets thay đổi
  useEffect(()=>{
    if(activeIdx >= count && count > 0) setActiveIdx(count-1);
  }, [count]);

  // Không render nếu không có ticket chờ
  if(count === 0) return null;

  const handleAccept = (id) => {
    setAcceptingId(id);
    setTimeout(()=>{
      onAccept(id);
      setAcceptingId(null);
      if(activeIdx >= count-1) setActiveIdx(Math.max(0, count-2));
    }, 600);
  };

  // ── MINIMIZED: chỉ hiện badge nhỏ ──
  if(minimized) {
    const hasUrgent = tickets.some(t=>t.uuTien==="Khẩn cấp");
    return (
      <div
        onClick={onExpand}
        style={{
          position:"fixed", bottom:24, right:24, zIndex:1500,
          display:"flex", alignItems:"center", gap:8,
          background: hasUrgent?"#dc2626":"#6366f1",
          color:"#fff", borderRadius:99,
          padding:"10px 16px 10px 12px",
          cursor:"pointer",
          boxShadow: hasUrgent
            ?"0 0 0 4px rgba(220,38,38,0.2), 0 8px 24px rgba(220,38,38,0.35)"
            :"0 4px 20px rgba(99,102,241,0.4)",
          fontFamily:"'Be Vietnam Pro',sans-serif",
          fontSize:13, fontWeight:700,
          animation: hasUrgent ? "pulseRed 1.4s infinite" : "none",
          transition:"all .2s",
        }}>
        <span style={{
          background:"rgba(255,255,255,0.25)", borderRadius:"50%",
          width:26, height:26, display:"flex", alignItems:"center",
          justifyContent:"center", fontSize:13, fontWeight:800, flexShrink:0,
        }}>{count}</span>
        🔔 {hasUrgent?"Ticket khẩn cấp!":"Ticket đang chờ"}
        <span style={{marginLeft:4, fontSize:10, opacity:.8}}>▲</span>
        <style>{`
          @keyframes pulseRed {
            0%,100%{box-shadow:0 0 0 4px rgba(220,38,38,0.2),0 8px 24px rgba(220,38,38,0.35)}
            50%{box-shadow:0 0 0 10px rgba(220,38,38,0.05),0 8px 24px rgba(220,38,38,0.5)}
          }
          @keyframes slideUp {
            from{opacity:0;transform:translateY(20px)}
            to{opacity:1;transform:translateY(0)}
          }
          @keyframes acceptPop {
            0%{transform:scale(1)}
            40%{transform:scale(1.06)}
            100%{transform:scale(1);opacity:0}
          }
        `}</style>
      </div>
    );
  }

  // ── EXPANDED PANEL ──
  const ticket = tickets[Math.min(activeIdx, count-1)];
  if(!ticket) return null;
  const pr = priorityRing[ticket.uuTien] || priorityRing["Thấp"];
  const isAccepting = acceptingId === ticket.id;

  return (
    <div style={{
      position:"fixed", bottom:24, right:24, zIndex:1500,
      width:360, fontFamily:"'Be Vietnam Pro',sans-serif",
      animation:"slideUp .25s ease",
    }}>
      <style>{`
        @keyframes pulseRed {
          0%,100%{box-shadow:0 0 0 3px rgba(220,38,38,0.15)}
          50%{box-shadow:0 0 0 8px rgba(220,38,38,0.04)}
        }
        @keyframes slideUp {
          from{opacity:0;transform:translateY(20px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes acceptAnim {
          0%{opacity:1;transform:scale(1)}
          50%{opacity:.6;transform:scale(.97)}
          100%{opacity:0;transform:scale(.95)}
        }
        @keyframes spin { to{transform:rotate(360deg)} }
        .notif-action-btn:hover { filter:brightness(.93); transform:scale(.98); }
      `}</style>

      {/* ── HEADER BAR ── */}
      <div style={{
        background:"#0f172a", borderRadius:"12px 12px 0 0",
        padding:"10px 14px", display:"flex", alignItems:"center", gap:8,
      }}>
        {/* Pulse dot */}
        <span style={{
          width:9, height:9, borderRadius:"50%", flexShrink:0,
          background: pr.pulse?"#ef4444":"#f59e0b",
          boxShadow: pr.pulse?"0 0 0 3px rgba(239,68,68,.25)":"none",
          animation: pr.pulse?"pulseRed 1.2s infinite":"none",
          display:"inline-block",
        }}/>
        <span style={{color:"#94a3b8", fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"1px", flex:1}}>
          🔔 Ticket đang chờ xử lý
        </span>
        {/* Phân trang */}
        {count > 1 && (
          <div style={{display:"flex", alignItems:"center", gap:4}}>
            <button onClick={()=>setActiveIdx(i=>Math.max(0,i-1))}
              disabled={activeIdx===0}
              style={{width:22,height:22,borderRadius:5,border:"none",background:"rgba(255,255,255,.08)",color:activeIdx===0?"#475569":"#94a3b8",cursor:activeIdx===0?"default":"pointer",fontSize:12,fontWeight:700}}>‹</button>
            <span style={{color:"#64748b",fontSize:11,fontWeight:600,minWidth:36,textAlign:"center"}}>
              {activeIdx+1}/{count}
            </span>
            <button onClick={()=>setActiveIdx(i=>Math.min(count-1,i+1))}
              disabled={activeIdx===count-1}
              style={{width:22,height:22,borderRadius:5,border:"none",background:"rgba(255,255,255,.08)",color:activeIdx===count-1?"#475569":"#94a3b8",cursor:activeIdx===count-1?"default":"pointer",fontSize:12,fontWeight:700}}>›</button>
          </div>
        )}
        {/* Minimize */}
        <button onClick={onMinimize}
          title="Thu nhỏ"
          style={{width:26,height:26,borderRadius:6,border:"none",background:"rgba(255,255,255,.08)",color:"#94a3b8",cursor:"pointer",fontSize:13,fontWeight:700,marginLeft:2,lineHeight:1}}>
          ▼
        </button>
      </div>

      {/* ── TICKET CARD ── */}
      <div style={{
        background: pr.bg,
        border:`1.5px solid ${pr.border}`,
        borderTop:"none",
        borderRadius:"0 0 12px 12px",
        overflow:"hidden",
        opacity: isAccepting ? 0 : 1,
        transition: "opacity .5s",
        animation: isAccepting ? "acceptAnim .6s forwards" : "none",
      }}>
        {/* Priority stripe */}
        <div style={{height:3, background:pr.accent, width:"100%"}}/>

        <div style={{padding:"14px 16px"}}>
          {/* ID + Priority */}
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8}}>
            <div style={{display:"flex", alignItems:"center", gap:7}}>
              <code style={{fontSize:12, fontWeight:800, background:"#0f172a", color:"#a5b4fc",
                padding:"2px 8px", borderRadius:5, letterSpacing:".5px"}}>{ticket.id}</code>
              <span style={{fontSize:11, fontWeight:700, color:pr.accent,
                background:`${pr.accent}18`, padding:"2px 8px", borderRadius:99}}>
                {pr.icon} {ticket.uuTien}
              </span>
            </div>
            <button
              onClick={()=>onDismiss(ticket.id)}
              title="Bỏ qua ticket này"
              style={{background:"none",border:"none",color:"#94a3b8",cursor:"pointer",fontSize:16,lineHeight:1,padding:"0 2px"}}>
              ×
            </button>
          </div>

          {/* Tiêu đề */}
          <div style={{fontSize:14, fontWeight:800, color:"#0f172a", marginBottom:5, lineHeight:1.4}}>
            {ticket.tieuDe}
          </div>

          {/* Meta info */}
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px 12px", marginBottom:9}}>
            {[
              ["🏢", ticket.phongBan],
              ["👤", ticket.nguoiGui],
              ["📅", ticket.ngayGui],
              ["📋", "Chờ xử lý"],
            ].map(([icon, val], i)=>(
              <div key={i} style={{fontSize:11.5, color:"#64748b", display:"flex", gap:4, alignItems:"center"}}>
                <span>{icon}</span>
                <span style={{fontWeight:500, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{val}</span>
              </div>
            ))}
          </div>

          {/* Mô tả ngắn */}
          {ticket.moTa && (
            <div style={{
              fontSize:11.5, color:"#475569", lineHeight:1.6,
              background:"rgba(0,0,0,0.04)", borderRadius:7, padding:"7px 10px",
              marginBottom:12,
              display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical",
              overflow:"hidden",
            }}>
              {ticket.moTa}
            </div>
          )}

          {/* Action buttons */}
          <div style={{display:"flex", gap:8}}>
            {/* NHẬN TICKET */}
            <button
              className="notif-action-btn"
              onClick={()=>handleAccept(ticket.id)}
              disabled={isAccepting}
              style={{
                flex:1, padding:"9px 0",
                background: isAccepting?"#10b981":pr.accent,
                color:"#fff", border:"none", borderRadius:8,
                fontWeight:700, fontSize:13, cursor:"pointer",
                fontFamily:"'Be Vietnam Pro',sans-serif",
                display:"flex", alignItems:"center", justifyContent:"center", gap:6,
                transition:"all .15s",
              }}>
              {isAccepting
                ? <><span style={{width:14,height:14,border:"2px solid rgba(255,255,255,.4)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin .7s linear infinite"}}/>Đang nhận...</>
                : <>✅ Nhận & Xử lý</>
              }
            </button>

            {/* XEM TẤT CẢ */}
            <button
              className="notif-action-btn"
              onClick={onNavigate}
              style={{
                padding:"9px 13px",
                background:"rgba(0,0,0,0.06)", color:"#334155",
                border:"1px solid rgba(0,0,0,0.08)", borderRadius:8,
                fontWeight:600, fontSize:12, cursor:"pointer",
                fontFamily:"'Be Vietnam Pro',sans-serif",
                whiteSpace:"nowrap", transition:"all .15s",
              }}>
              📋 Xem tất cả
            </button>
          </div>
        </div>

        {/* Dots indicator nếu có nhiều ticket */}
        {count > 1 && (
          <div style={{display:"flex", justifyContent:"center", gap:5, padding:"8px 0 10px",
            borderTop:"1px solid rgba(0,0,0,0.06)"}}>
            {tickets.map((_, i)=>(
              <div key={i} onClick={()=>setActiveIdx(i)} style={{
                width: i===activeIdx?18:7, height:7, borderRadius:99,
                background: i===activeIdx?pr.accent:"rgba(0,0,0,0.15)",
                cursor:"pointer", transition:"all .2s",
              }}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
