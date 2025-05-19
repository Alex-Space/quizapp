export const generateOptions = (correctAnswer, allCountries, optionsCount = 4) => {
    const options = new Set([correctAnswer]);
    const availableCountries = allCountries.filter(country => country !== correctAnswer);

    while (options.size < Math.min(optionsCount, allCountries.length)) {
        const randomIndex = Math.floor(Math.random() * availableCountries.length);
        options.add(availableCountries[randomIndex]);
    }

    return Array.from(options).sort(() => Math.random() - 0.5);
};
