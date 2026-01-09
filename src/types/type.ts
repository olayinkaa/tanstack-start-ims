export type LegalMonetaryTotal = {
    id: number;
    line_extension_amount: number;
    tax_exclusive_amount: number;
    tax_inclusive_amount: number;
    payable_amount: number;
};

export type PostalAddress = {
    id: number;
    street_name: string;
    city_name: string;
    lga: string;
    state: string;
    postal_zone: string;
    country: string;
};

export type Party = {
    id: number;
    party_name: string;
    tin: string;
    email: string;
    telephone: string;
    business_description: string;
    postal_address: PostalAddress;
};

export type Item = {
    id: number;
    name: string;
    description: string;
    sellers_item_identification: string | null;
};

export type Price = {
    id: number;
    price_amount: number;
    base_quantity: number;
    price_unit: string;
};

export type TaxCategory = {
    id: number;
    percent: number;
};

export type TaxSubtotal = {
    tax_amount: number;
    tax_category: TaxCategory;
    taxable_amount: number;
};

export type TaxTotal = {
    tax_amount: number;
    tax_subtotal: Array<TaxSubtotal>;
};

export type PaymentStatus = 'REJECTED' | 'PAID' | 'PAID';
