import { int } from 'zod';
import { Item, LegalMonetaryTotal, Party, PaymentStatus, Price, TaxTotal } from './type';

export interface InvoiceReport {
    date: string;
    invoiceNo: string;
    amount: number;
    customerName: string;
    event: string;
    status: 'Paid' | 'Pending' | 'Failed' | 'Refunded';
}

export interface IUser {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    department: string;
    enabled: boolean;
    created_at: string;
    updated_at: string;
    role: 'SUPER ADMIN';
    permissions: Array<string>;
}

export interface IUserRole {
    id: number;
    name: string;
}

export interface InvoiceData {
    product_service_code: string;
    updated_at: string;
    document_currency_code: 'NGN';
    business_id: string;
    invoice_type_code: string;
    payment_status: string;
    readonly tax_point_date: string;
    tax_currency_code: 'NGN';
    accounting_cost: string;
    buyer_reference: null;
    readonly issue_date: string;
    irn: string;
    readonly due_date: string;
    issue_time: null;
    note: string;
    status: string;
    service_id: string;
    reference: string;
    message: string;
    id: number;
    sign_status: boolean;
}

interface InvoiceLine {
    id: number;
    hsn_code: string;
    product_category: string;
    isic_code: string | null;
    service_category: string | null;
    discount_rate: number;
    discount_amount: number;
    fee_rate: number;
    fee_amount: number;
    invoiced_quantity: number;
    line_extension_amount: number;
    product_service_code: string | null;
    item: Item;
    price: Price;
}

export interface InvoiceDetails {
    id?: string;
    invoice_type_code: string;
    note: string;
    tax_total: Array<TaxTotal>;
    payment_means: Array<any>;
    legal_monetary_total: LegalMonetaryTotal;
    additional_document_reference: Array<any>;
    accounting_supplier_party: Party;
    accounting_cost: string;
    issue_date: string;
    document_currency_code: string;
    invoice_line: Array<InvoiceLine>;
    document_reference: Array<any>;
    irn: string;
    accounting_customer_party: Party;
    payment_status: PaymentStatus;
    readonly due_date: string;
    billing_reference: Array<any>;
    tax_representative_party: null;
    actual_delivery_date: string;
    tax_point_date: string;
    buyer_reference: null;
    bill_party: null;
    allowance_charge: Array<any>;
    payee_party: null;
    ship_party: null;
    issue_time: null;
    payment_terms_note: string;
    tax_currency_code: string;
    invoice_delivery_period: null;
    business_id: string;
    qr_code?: string;
}

export interface IProductData {
    id: 23;
    name: string;
    code: string;
    type: string;
    hsn_code: string;
    product_category: string;
    isic_code: null;
    service_category: null;
    created_by_name: string;
    updated_by_name: null;
    created_at: string;
    is_taxable: boolean;
    tax_category: string;
    percentage: number;
    invoice_type_code: string;
    document_currency_code: string;
    tax_currency_code: string;
    is_discounted: boolean;
    discount_rate: number;
}

