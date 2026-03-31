export class AccountEntry {
    value;
    description;
    accountEntryCategory;
    accountNature;

    constructor(
        value,
        description,
        accountEntryCategory,
        accountNature
    ) {
        this.value = value;
        this.description = description;
        this.accountEntryCategory = accountEntryCategory;
        this.accountNature = accountNature;
    }
}