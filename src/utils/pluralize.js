export const pluralize = (count, variants, locale = 'ru-RU') => {
    const pluralRules = new Intl.PluralRules(locale);
    const rule = pluralRules.select(count);

    const ruleToIndex = {
        one: 0,
        few: 1,
        many: 2,
        other: 2,
    };

    return variants[ruleToIndex[rule]] || variants[2];
};
