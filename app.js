const searchPenderConfig = { serverId: 6625, active: true };

const searchPenderHandler = async (data) => {
    const items = data.toString().split(',');
    return items.map(x => x.trim()).filter(Boolean);
};
function checkStatus_6625() {
    return searchPenderConfig.active ? "OK" : "ERR";
}

console.log("Module searchPender loaded successfully.");