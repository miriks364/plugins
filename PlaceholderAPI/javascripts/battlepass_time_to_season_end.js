var message = PlaceholderAPI.static.setPlaceholders(BukkitPlayer, "%battlepass_time_to_season_end%");

/*function replaceSymbols(){
	return message.replace('mo', 'мес').replace('w', 'н').replace('d','д').replace('h', 'ч').replace('m', 'м').replace('s', 'с');
}

replaceSymbols();
*/
function a() {
    message = message.split(" ");
	var time = 0;
    message.forEach(function (str) {
        var type = str.replaceAll("0", "").replaceAll("1", "").replaceAll("2", "").replaceAll("3", "").replaceAll("4", "").replaceAll("5", "").replaceAll("6", "").replaceAll("7", "").replaceAll("8", "").replaceAll("9", "");
        switch(type) {
            case "mo": {
                time+=parseInt(str.replace(type))*60*60*24*30;
                break;
            }
            case "w": {
                time+=parseInt(str.replace(type))*60*60*24*7;
                break;
            }
            case "d": {
                time+=parseInt(str.replace(type))*60*60*24;
                break;
            }
            case "h": {
                time+=parseInt(str.replace(type))*60*60;
                break;
            }
            case "m": {
                time+=parseInt(str.replace(type))*60;
                break;
            }
            case "s": {
                time+=parseInt(str.replace(type));
                break;
            }
        }
    })
    var mo = Math.floor(time / (60*60*24*30));
    time -= mo * 60*60*24*30;
    var d = Math.floor(time / (60*60*24));
    time -= d * 60*60*24;
    var h = Math.floor(time / (60*60));
    time -= h * 60*60;
    var m = Math.floor(time / 60);
    time -= m * 60;
    var mess = "";
    if (mo != 0)
        mess += mo + " мес ";
    if (d != 0)
        mess += d+" д ";
    if (h != 0)
        mess += h+" ч ";
    if (m != 0)
        mess += m+" м ";
    return mess + time + " с";
}

a()