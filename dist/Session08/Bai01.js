var weekDays;
(function (weekDays) {
    weekDays[weekDays["thuHai"] = 0] = "thuHai";
    weekDays[weekDays["thuBa"] = 1] = "thuBa";
    weekDays[weekDays["thuTu"] = 2] = "thuTu";
    weekDays[weekDays["thuNam"] = 3] = "thuNam";
    weekDays[weekDays["thuSau"] = 4] = "thuSau";
    weekDays[weekDays["thuBay"] = 5] = "thuBay";
    weekDays[weekDays["chuNhat"] = 6] = "chuNhat";
})(weekDays || (weekDays = {}));
for (let i = weekDays.thuHai; i <= weekDays.chuNhat; i++) {
    console.log(weekDays[i]);
}
