export const pluralize = (count, variants) => {
    const lastTwo = count % 100;
    const lastOne = count % 10;

    if (lastTwo >= 11 && lastTwo <= 19) {
        return variants[2];
    }

    switch (lastOne) {
        case 1:
            return variants[0];
        case 2:
        case 3:
        case 4:
            return variants[1];
        default:
            return variants[2];
    }
};
