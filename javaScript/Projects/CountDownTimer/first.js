

setInterval(() => {
    const result = document.getElementById("result");

    const curr = Date.now();
    const oly = new Date(2028, 6, 14).getTime();

    let diff = oly - curr;
    const day = (diff) / (1000 * 60 * 60 * 24);
    const hour = (day - Math.floor(day)) * 24;
    const min = (hour - Math.floor(hour)) * 60;
    const sec = (min - Math.floor(min)) * 60;

    result.textContent = `${Math.floor(day)} days, ${Math.floor(hour)} hours, ${Math.floor(min)} minutes, ${Math.floor(sec)} seconds`;

},1000);
