async function load() {
    let r = await fetch("/agents");
    let json = await r.json();
    let html = "";
    for (let id in json) {
        let a = json[id];
        html += `<div class="agent">
                    <b>${a.agent_id}</b><br>
                    CPU: ${a.cpu}%<br>
                    RAM: ${a.ram} MB<br>
                    Scraper: ${a.scraper}<br>
                    Status: ${a.status}<br>
                    Last Seen: ${a.time}
                 </div>`;
    }
    document.getElementById("agents").innerHTML = html;
}
setInterval(load, 2000);
