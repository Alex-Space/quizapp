export const pluralize = (count, variants, locale = 'ru-RU') => {
    const pluralRules = new Intl.PluralRules(locale);
    const rule = pluralRules.select(count);

    // Соответствие между правилами и индексами variants
    const ruleToIndex = {
        one: 0, // 1 яблоко
        few: 1, // 2 яблока
        many: 2, // 5 яблок
        other: 2, // 1.5 яблока (для некоторых локалей)
    };

    return variants[ruleToIndex[rule]] || variants[2];
};
