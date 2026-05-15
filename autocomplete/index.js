function createAutoComplete(data) {
    const sortedData = [...data].sort();

    return function (prefix) {
        if (prefix === undefined || prefix === '') return [];

        const lowerPrefix = prefix.toLowerCase();
        const len = sortedData.length;

        function compare(item, pref) {
            const itemLower = item.toLowerCase();
            if (itemLower.startsWith(pref)) return 0;
            return itemLower < pref ? -1 : 1;
        }

        let low = 0;
        let high = len;
        while (low < high) {
            const mid = Math.floor((low + high) / 2);
            if (compare(sortedData[mid], lowerPrefix) >= 0) {
                high = mid;
            } else {
                low = mid + 1;
            }
        }
        const start = low;

        if (start >= len || !sortedData[start].toLowerCase().startsWith(lowerPrefix)) {
            return [];
        }

        low = start;
        high = len;
        while (low < high) {
            const mid = Math.floor((low + high) / 2);
            if (sortedData[mid].toLowerCase().startsWith(lowerPrefix)) {
                low = mid + 1;
            } else if (compare(sortedData[mid], lowerPrefix) < 0) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }
        const end = low;

        return sortedData.slice(start, end);
    };
}

module.exports = { createAutoComplete };
